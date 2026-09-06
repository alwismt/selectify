package app

import "alwis.dev/selectify/internal/repo"

type Repo struct {
	CartRepo                     repo.CartRepo
	CategoryRepo                 repo.CategoryRepo
	CurrencyRepo                 repo.CurrencyRepo
	EventRepo                    repo.EventRepo
	OrderRepo                    repo.OrderRepo
	PasswordResetRepo            repo.PasswordResetRepo
	ProductRepo                  repo.ProductRepo
	ProductFileRepo              repo.ProductFileRepo
	ProductVariantsRepo          repo.ProductVariantsRepo
	ProductVariantAttributesRepo repo.ProductVariantAttributesRepo
	PaymentRepo                  repo.PaymentRepo
	TxRepo                       repo.TransactionRepo
	UserRepo                     repo.UserRepo
	UserAddressRepo              repo.UserAddressRepo
	UserFileRepo                 repo.UserFileRepo
	UserRoleRepo                 repo.UserRoleRepo
	UserSessionRepo              repo.UserSessionRepo
	UserDeviceRepo               repo.UserDeviceRepo
}

func NewRepository() *Repo {
	repository := new(Repo)

	repository.CartRepo = repo.NewCartRepo(appEnv.dbConn)
	repository.CategoryRepo = repo.NewCategoryRepo(appEnv.dbConn)
	repository.CurrencyRepo = repo.NewCurrencyRepo(appEnv.dbConn)
	repository.EventRepo = repo.NewEventRepo(appEnv.dbConn)
	repository.OrderRepo = repo.NewOrderRepo(appEnv.dbConn)
	repository.PasswordResetRepo = repo.NewPasswordResetRepo(appEnv.dbConn)
	repository.ProductRepo = repo.NewProductRepo(appEnv.dbConn)
	repository.ProductFileRepo = repo.NewProductFileRepo(appEnv.dbConn)
	repository.ProductVariantsRepo = repo.NewProductVariantRepo(appEnv.dbConn)
	repository.ProductVariantAttributesRepo = repo.NewProductVariantAttributesRepo(appEnv.dbConn)
	repository.TxRepo = repo.NewTransactionRepository(appEnv.dbConn)
	repository.UserRepo = repo.NewUserRepo(appEnv.dbConn)
	repository.UserFileRepo = repo.NewUserFileRepo(appEnv.dbConn)
	repository.UserAddressRepo = repo.NewUserAddressRepo(appEnv.dbConn)
	repository.UserRoleRepo = repo.NewUserRoleRepo(appEnv.dbConn)
	repository.UserSessionRepo = repo.NewUserSessionRepo(appEnv.dbConn)
	repository.UserDeviceRepo = repo.NewUserDeviceRepo(appEnv.dbConn)
	repository.PaymentRepo = repo.NewPaymentRepo(appEnv.dbConn)

	return repository
}
