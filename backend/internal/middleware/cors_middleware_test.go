package middleware

import (
	"net/http"
	"net/http/httptest"
	"os"
	"testing"

	"alwis.dev/selectify/internal/program"
)

func TestIsAllowedOrigin_Defaults(t *testing.T) {
	resetAllowedOriginsForTest()
	t.Cleanup(resetAllowedOriginsForTest)

	program.AppPrefix = "API"
	_ = os.Unsetenv("API_CORS_ALLOWED_ORIGINS")

	cases := []struct {
		origin string
		want   bool
	}{
		{"https://selectify.alwis.dev", true},
		{"https://selectify.ewisnet.com", true},
		{"http://localhost:3000", true},
		{"https://evil.example.com", false},
		{"https://selectify.alwis.dev.evil.com", false},
	}

	for _, tc := range cases {
		if got := isAllowedOrigin(tc.origin); got != tc.want {
			t.Errorf("isAllowedOrigin(%q) = %v, want %v", tc.origin, got, tc.want)
		}
	}
}

func TestIsAllowedOrigin_EnvOverride(t *testing.T) {
	resetAllowedOriginsForTest()
	t.Cleanup(func() {
		_ = os.Unsetenv("API_CORS_ALLOWED_ORIGINS")
		resetAllowedOriginsForTest()
	})

	program.AppPrefix = "API"
	t.Setenv("API_CORS_ALLOWED_ORIGINS", "https://app.example.com, https://admin.example.com")

	if !isAllowedOrigin("https://app.example.com") {
		t.Fatal("expected app.example.com to be allowed")
	}
	if !isAllowedOrigin("https://admin.example.com") {
		t.Fatal("expected admin.example.com to be allowed")
	}
	if isAllowedOrigin("https://selectify.ewisnet.com") {
		t.Fatal("default origins should be replaced when env is set")
	}
}

func TestCORSMiddleware_RejectsDisallowedOrigin(t *testing.T) {
	resetAllowedOriginsForTest()
	t.Cleanup(resetAllowedOriginsForTest)

	program.AppPrefix = "API"
	_ = os.Unsetenv("API_CORS_ALLOWED_ORIGINS")

	handler := CORSMiddleware()(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	}))

	req := httptest.NewRequest(http.MethodPost, "/api/v1/auth/login", nil)
	req.Header.Set("Origin", "https://evil.example.com")
	rec := httptest.NewRecorder()
	handler.ServeHTTP(rec, req)

	if rec.Code != http.StatusForbidden {
		t.Fatalf("status = %d, want 403", rec.Code)
	}
}

func TestCORSMiddleware_AllowsEwisnetOrigin(t *testing.T) {
	resetAllowedOriginsForTest()
	t.Cleanup(resetAllowedOriginsForTest)

	program.AppPrefix = "API"
	_ = os.Unsetenv("API_CORS_ALLOWED_ORIGINS")

	called := false
	handler := CORSMiddleware()(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		called = true
		w.WriteHeader(http.StatusOK)
	}))

	req := httptest.NewRequest(http.MethodPost, "/api/v1/auth/login", nil)
	req.Header.Set("Origin", "https://selectify.ewisnet.com")
	rec := httptest.NewRecorder()
	handler.ServeHTTP(rec, req)

	if rec.Code != http.StatusOK {
		t.Fatalf("status = %d, want 200", rec.Code)
	}
	if !called {
		t.Fatal("expected next handler to be called")
	}
	if got := rec.Header().Get("Access-Control-Allow-Origin"); got != "https://selectify.ewisnet.com" {
		t.Fatalf("ACAO = %q, want request origin", got)
	}
}

func TestCORSMiddleware_OptionsPreflightReturns204(t *testing.T) {
	resetAllowedOriginsForTest()
	t.Cleanup(resetAllowedOriginsForTest)

	program.AppPrefix = "API"
	_ = os.Unsetenv("API_CORS_ALLOWED_ORIGINS")

	called := false
	handler := CORSMiddleware()(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		called = true
		w.WriteHeader(http.StatusOK)
	}))

	req := httptest.NewRequest(http.MethodOptions, "/api/v1/auth/login", nil)
	req.Header.Set("Origin", "https://selectify.ewisnet.com")
	rec := httptest.NewRecorder()
	handler.ServeHTTP(rec, req)

	if rec.Code != http.StatusNoContent {
		t.Fatalf("status = %d, want 204", rec.Code)
	}
	if called {
		t.Fatal("OPTIONS should not call next handler")
	}
	if got := rec.Header().Get("Access-Control-Allow-Origin"); got != "https://selectify.ewisnet.com" {
		t.Fatalf("ACAO = %q, want request origin", got)
	}
}

func TestCORSMiddleware_OptionsWithoutOriginReturns204(t *testing.T) {
	resetAllowedOriginsForTest()
	t.Cleanup(resetAllowedOriginsForTest)

	handler := CORSMiddleware()(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		t.Fatal("OPTIONS should not call next handler")
	}))

	req := httptest.NewRequest(http.MethodOptions, "/api/v1/auth/login", nil)
	rec := httptest.NewRecorder()
	handler.ServeHTTP(rec, req)

	if rec.Code != http.StatusNoContent {
		t.Fatalf("status = %d, want 204", rec.Code)
	}
}

func TestHeadersMiddleware_NoCORSHeaders(t *testing.T) {
	handler := HeadersMiddleware()(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
	}))

	req := httptest.NewRequest(http.MethodGet, "/", nil)
	rec := httptest.NewRecorder()
	handler.ServeHTTP(rec, req)

	if got := rec.Header().Get("Access-Control-Allow-Origin"); got != "" {
		t.Fatalf("unexpected ACAO from HeadersMiddleware: %q", got)
	}
}
