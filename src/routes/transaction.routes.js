const { Router } = require("express");
const transactionController = require("../controllers/transaction.controller");
const authMiddleware = require("../middleware/auth.middleware");

const transactionRoutes = Router();

/*

POST  /api/transactions/
Create a new transaction

*/

transactionRoutes.post(
  "/",
  transactionController.createTransaction,
  authMiddleware.authMiddleware,
);

/*
POST  /api/transactions/system/initial-funds
Create initial funds transaction from system user
*/
transactionRoutes.post(
  "/system/initial-funds",
  authMiddleware.authSystemUserMiddleware,
  transactionController.createInitialFundsTransaction,
);

/* API to add fund in system account
POST /api/transactions/fund-system
*/
transactionRoutes.post("/fund-system", transactionController.fundSystemAccount);

module.exports = transactionRoutes;
