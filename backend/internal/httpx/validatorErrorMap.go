package httpx

import (
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ValidationErrorsToMap(err error) map[string]string {
	errors := make(map[string]string)

	ve, ok := err.(validator.ValidationErrors)
	if !ok {
		return errors
	}

	for _, fe := range ve {
		field := validationFieldPath(fe)
		tag := fe.Tag()

		if fe.Field() == "CountryCode" {
			switch tag {
			case "len":
				errors[field] = "Country code must be 2 characters"
			default:
				errors[field] = "Invalid country code"
			}
			continue
		}

		switch tag {
		case "required":
			errors[field] = "This field is required"
		case "email":
			errors[field] = "Invalid email address"
		case "min":
			errors[field] = "Too short"
		case "max":
			errors[field] = "Too long"
		case "len":
			errors[field] = "Wrong length"
		default:
			errors[field] = "Invalid value"
		}
	}

	return errors
}

func toSnakeCase(s string) string {
	var out []rune
	for i, r := range s {
		if i > 0 && r >= 'A' && r <= 'Z' {
			out = append(out, '_')
		}
		out = append(out, rune(strings.ToLower(string(r))[0]))
	}
	return string(out)
}

func validationFieldPath(fe validator.FieldError) string {
	namespace := fe.Namespace()
	parts := strings.SplitN(namespace, ".", 2)
	if len(parts) == 2 {
		namespace = parts[1]
	}

	namespace = regexp.MustCompile(`\.([A-Z])`).ReplaceAllStringFunc(namespace, func(s string) string {
		return "." + strings.ToLower(s[1:])
	})

	if len(namespace) > 0 {
		namespace = strings.ToLower(namespace[:1]) + namespace[1:]
	}
	return namespace
}
