.PHONY: install-go-tools

define install_go_tools
	@go install golang.org/x/tools/gopls@latest
	@go install golang.org/x/tools/cmd/goimports@latest
	@go install github.com/golangci/golangci-lint/cmd/golangci-lint@latest
endef

install-go-tools:
ifeq ($(OS),Windows_NT)
	@powershell -Command "Write-Host 'Installing Go development tools...' -ForegroundColor Cyan"
	$(install_go_tools)
	@powershell -Command "Write-Host 'Go tools installed successfully!' -ForegroundColor Green"
else
	@echo "$(GREEN)Installing Go development tools...$(RESET)"
	$(install_go_tools)
	@echo "$(GREEN)Go tools installed successfully!$(RESET)"
endif