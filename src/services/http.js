import axios from "axios";
// export const BaseUrl = "http://137.184.199.153:4030";
export const BaseUrl = "https://apidairy.paisaexch.com";

const APICall = async (endpoint, method, data, headers) => {
  const options = {
    method: method,
    url: endpoint,
    data: data ? data : {},
    headers: headers ? headers : {},
  };

  try {
    const response = await axios.request(options);
    return response.data;
  } catch (err) {
    if (err.response && err.response.data) {
      // If API gives a structured response
      return err.response.data;
    } else {
      return {
        success: false,
        message: err.message || "An error occurred",
      };
    }
  }
};

export async function UserLoginAPI(data) {
  const response = await APICall(BaseUrl + "/adminLogin", "POST", data, {});
  return response;
}

export async function CreateUserAPI(data, token) {
  return await APICall(BaseUrl + "/createUser", "POST", data, {
    Authorization: `Bearer ${token}`,
  });
}

export async function GetUserAPI(token) {
  return await APICall(
    BaseUrl + "/getUser",
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
    }
  );
}

export async function DeleteUserAPI(id, token) {
  return await APICall(
    BaseUrl + "/deleteUser" + "/" + id,
    "DELETE",
    {},
    {
      Authorization: `Bearer ${token}`,
    }
  );
}

export async function UpdateUserAPI(id, data, token) {
  try {
    return await APICall(BaseUrl + "/updateUser/" + id, "PUT", data, {
      Authorization: `Bearer ${token}`,
    });
  } catch (err) {
    console.error("UpdateUserAPI Error:", err);
    throw err;
  }
}

export async function GetProductAPI(token) {
  return await APICall(
    BaseUrl + "/getProduct",
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
    }
  );
}

export async function CreateProductAPI(data, token) {
  return await APICall(BaseUrl + "/createProduct", "POST", data, {
    Authorization: `Bearer ${token}`,
  });
}
export async function DeleteProductAPI(id, token) {
  return await APICall(
    BaseUrl + "/deleteProduct" + "/" + id,
    "DELETE",
    {},
    {
      Authorization: `Bearer ${token}`,
    }
  );
}

export async function UpdateProductAPI(id, data, token) {
  try {
    return await APICall(BaseUrl + "/updateProduct/" + id, "PUT", data, {
      Authorization: `Bearer ${token}`,
    });
  } catch (err) {
    console.error("UpdateProductAPI Error:", err);
    throw err;
  }
}

export async function GetUserByIdAPI(id, token) {
  return await APICall(
    `${BaseUrl}/getUserById/${id}`,
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }
  );
}

export async function ManualPaymentAPI(id, data, token) {
  const response = await APICall(
    BaseUrl + "/manualPayment" + "/" + id,
    "PUT",
    data,
    {
      Authorization: `Bearer ${token}`,
    }
  );
  return response;
}

export async function UpdaterPasswordAPI(id, data, token) {
  const response = await APICall(
    BaseUrl + "/updatePassword" + "/" + id,
    "PUT",
    data,
    {
      Authorization: `Bearer ${token}`,
    }
  );
  return response;
}

export async function GetPurchaseAPI(token) {
  return await APICall(
    BaseUrl + "/getPurchase",
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
    }
  );
}

export async function GetPaymentAPI(token) {
  return await APICall(
    BaseUrl + "/getPayment",
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
    }
  );
}

export async function GetPurchaseByUserIdAPI(id, token) {
  return await APICall(
    `${BaseUrl}/getPurchaseByUser/${id}`,
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }
  );
}

export async function GetPaymentByUserIdAPI(id, token) {
  return await APICall(
    `${BaseUrl}/getPaymentByUser/${id}`,
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }
  );
}

export async function CreateSalesmanAPI(data, token) {
  try {
    const response = await APICall(BaseUrl + "/createSales", "POST", data, {
      Authorization: `Bearer ${token}`,
    });
    return response;
  } catch (error) {
    console.error("API call failed:", error);
    throw error;
  }
}

export async function GetSalesmanAPI(token) {
  return await APICall(
    BaseUrl + "/getSales",
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
    }
  );
}

export async function UpdateSalesmanAPI(id, data, token) {
  try {
    return await APICall(BaseUrl + "/updateUser/" + id, "PUT", data, {
      Authorization: `Bearer ${token}`,
    });
  } catch (err) {
    console.error("UpdateUserAPI Error:", err);
    throw err;
  }
}

// export async function GetPaymentByUserAPI(userId, token) {
//   return await APICall(
//     `${BaseUrl}/getPaymentByUser/${userId}`,
//     "GET",
//     {},
//     {
//       Authorization: `Bearer ${token}`,
//       "Content-Type": "application/json",
//     }
//   );
// }

export async function GetTotalSalesAPI(token) {
  return await APICall(
    `${BaseUrl}/getTotalSales`,
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }
  );
}

// Get total active users
export async function GetTotalActiveUserAPI(token) {
  return await APICall(
    `${BaseUrl}/getTotalActiveUser`,
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }
  );
}
// Get total Transactions
export async function GetTotalTransactionsAPI(token) {
  return await APICall(
    `${BaseUrl}/getTotalTransactions`,
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }
  );
}

// Get total Recharge
export async function GetTotalRechargeAPI(token) {
  // console.log("1");
  return await APICall(
    `${BaseUrl}/getTotalRecharge`,
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }
  );
}
// Get total Pendingpayments
export async function GetTotalPendingpaymentAPI(token) {
  return await APICall(
    `${BaseUrl}/getPendingPayment`,
    "GET",
    {},
    {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }
  );
}

// manualPurchase
export async function CreateManualPurchaseAPI(data, token) {
  return await APICall(BaseUrl + "/createManualPurchase", "POST", data, {
    Authorization: `Bearer ${token}`,
  });
}

//  updateManualPayment
export async function UpdateManualPaymentAPI(id, data, token) {
  try {
    return await APICall(BaseUrl + "/updateManualPayment/" + id, "PUT", data, {
      Authorization: `Bearer ${token}`,
    });
  } catch (err) {
    console.error("updateManualPaymentAPI Error:", err);
    throw err;
  }
}
// deleteManualPayment/681d98e5bf238204df9b1070' \

export async function DeleteManualPaymentAPI(id, token) {
  return await APICall(`${BaseUrl}/deleteManualPayment/${id}`, "DELETE", null, {
    Authorization: `Bearer ${token}`,
  });
}
//deleteManualPurchase/681d8b5abf238204df9b105b'
export async function DeletedeleteManualPurchaseAPI(id, token) {
  return await APICall(
    `${BaseUrl}/deleteManualPurchase/${id}`,
    "DELETE",
    null,
    {
      Authorization: `Bearer ${token}`,
    }
  );
}

// updateManualPurchase/681d8a3a538e578ef1fae248'
export async function UpdateManualPurchaseAPI(id, data, token) {
  try {
    return await APICall(BaseUrl + "/updateManualPurchase/" + id, "PUT", data, {
      Authorization: `Bearer ${token}`,
    });
  } catch (err) {
    console.error("updateManualPurchaseAPI Error:", err);
    throw err;
  }
}
