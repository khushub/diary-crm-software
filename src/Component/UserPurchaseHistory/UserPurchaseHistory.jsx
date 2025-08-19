import React, { useState, useMemo, useEffect } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Paper,
  useMediaQuery,
  createTheme,
  ThemeProvider,
  responsiveFontSizes,
  Button,
} from "@mui/material";

// Theme setup
let theme = createTheme({
  palette: {
    primary: { main: "#1976d2" },
    secondary: { main: "#388e3c" },
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
  },
});
theme = responsiveFontSizes(theme);

const UserPurchaseHistory = ({ user, Data }) => {
  const today = new Date();
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);
  const formatDate = (date) => date.toISOString().split("T")[0];

  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(formatDate(sevenDaysAgo));
  const [endDate, setEndDate] = useState(formatDate(today));
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [mockData, setMockData] = useState([]);

  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const isSm = useMediaQuery(theme.breakpoints.down("md"));
  const fontSize = isXs ? "0.6rem" : isSm ? "0.7rem" : "0.85rem";

  useEffect(() => {
    if (!Data || Data.length === 0) return;
    let previousBalance = user?.balance || 0;
    const updatedData = Data.map((item) => {
      const newItem = {
        ...item,
        userBalance: previousBalance,
      };
      previousBalance += item.totalAmount || 0;
      return newItem;
    });
    // console.log("Datatest", updatedData);
    setMockData(updatedData);
  }, [Data, user]);

  // console.log("MockData", mockData);
  const filteredData = useMemo(() => {
    const lowerSearch = searchTerm.toLowerCase();
    return (mockData || []).filter((row) => {
      const userName = row.userId?.name?.toLowerCase() || "";
      const totalAmount = row.totalAmount?.toString() || "";
      const itemsText = row.items
        ?.map(
          (item) => `${item.productId?.name?.toLowerCase() || ""} ${item.price}`
        )
        .join(" ");

      const createdDate = new Date(row.createdAt);
      const isInDateRange =
        (!startDate || createdDate >= new Date(startDate)) &&
        (!endDate || createdDate <= new Date(endDate + "T23:59:59"));

      const matchesSearch =
        userName.includes(lowerSearch) ||
        totalAmount.includes(lowerSearch) ||
        itemsText.includes(lowerSearch);

      return matchesSearch && isInDateRange;
    });
  }, [searchTerm, startDate, endDate, mockData]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setStartDate(formatDate(sevenDaysAgo));
    setEndDate(formatDate(today));
    setPage(0);
  };

  return (
    <ThemeProvider theme={theme}>
      <Box maxWidth="xl" mx="auto">
        <Box mb={2}>
          <h1
            className="text-xl p-2 text-white font-bold border-b-4 pb-2"
            style={{
              backgroundImage: "linear-gradient(261deg, #032e43, #04739a)",
            }}
          >
            Purchase Requests
          </h1>
        </Box>

        <Box display="flex" gap={2} mb={2} flexWrap="wrap">
          <TextField
            label="Search anything"
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(0);
            }}
            sx={{
              minWidth: 200,
              "& .MuiInputBase-root": { fontSize },
              "& .MuiInputLabel-root": { fontSize },
            }}
          />
          <TextField
            label="Start Date"
            type="date"
            size="small"
            InputLabelProps={{ shrink: true }}
            value={startDate}
            onChange={(e) => {
              setStartDate(e.target.value);
              setPage(0);
            }}
            sx={{ minWidth: 160, fontSize }}
          />
          <TextField
            label="End Date"
            type="date"
            size="small"
            InputLabelProps={{ shrink: true }}
            value={endDate}
            onChange={(e) => {
              setEndDate(e.target.value);
              setPage(0);
            }}
            sx={{ minWidth: 160, fontSize }}
          />
          <Button
            variant="outlined"
            color="secondary"
            onClick={handleClearFilters}
            sx={{ fontSize, height: "40px", alignSelf: "center" }}
          >
            Clear Filters
          </Button>
        </Box>

        <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
          <Table size="small">
            <TableHead>
              <TableRow
                sx={{
                  backgroundImage: "linear-gradient(261deg, #032e43, #04739a)",
                }}
              >
                {[
                  "S.No",
                  "Name",
                  "Items-list",
                  "Date",
                  "Purchase ID",
                  "Total",
                  user.type.toLowerCase() === "postpaid" ? "Limit" : "Balance",
                ].map((head) => (
                  <TableCell
                    key={head}
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {head}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredData.length > 0 ? (
                (() => {
                  const sortedData = filteredData.slice(
                    page * rowsPerPage,
                    page * rowsPerPage + rowsPerPage
                  );
                  const rows = sortedData.map((row, index) => {
                    return (
                      <TableRow key={index}>
                        <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                          {page * rowsPerPage + index + 1}
                        </TableCell>
                        <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                          {row.userId?.name || "-"}
                        </TableCell>
                        <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                          <Box display="flex" flexDirection="column" gap={0.5}>
                            <Box
                              display="flex"
                              justifyContent="space-between"
                              fontWeight="bold"
                              borderBottom="1px solid #ccc"
                              pb={0.5}
                            >
                              <Box width="120px">Name</Box>
                              <Box width="120px">Quantity</Box>
                              <Box width="120px">Price</Box>
                            </Box>
                            {row.items?.map((item, i) => (
                              <Box
                                key={i}
                                display="flex"
                                justifyContent="space-between"
                                borderBottom={
                                  i !== row.items.length - 1
                                    ? "1px dotted #eee"
                                    : "none"
                                }
                                pt={0.5}
                              >
                                <Box width="120px">
                                  {item.productId?.name || "-"}
                                </Box>
                                <Box width="120px">
                                  {item.quantity}
                                  {item.productId?.type}
                                </Box>
                                <Box width="120px">₹{item.price}</Box>
                              </Box>
                            ))}
                          </Box>
                        </TableCell>
                        <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                          {new Date(row.createdAt).toLocaleDateString("en-GB")}
                        </TableCell>
                        <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                          {row._id}
                        </TableCell>
                        <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                          ₹
                          {Number(row.totalAmount).toLocaleString("en-IN", {
                            minimumFractionDigits: 1,
                            maximumFractionDigits: 1,
                          })}
                        </TableCell>
                        <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                          ₹
                          {Number(row.userBalance).toLocaleString("en-IN", {
                            minimumFractionDigits: 1,
                            maximumFractionDigits: 1,
                          })}
                        </TableCell>
                      </TableRow>
                    );
                  });
                  return rows;
                })()
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ fontSize }}>
                    No Data Found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {isXs && (
          <Box textAlign="center" mt={1} fontSize="0.75rem" color="gray">
            Swipe left/right to scroll →
          </Box>
        )}

        <TablePagination
          component="div"
          count={filteredData.length}
          page={page}
          onPageChange={(e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 10, 25, 50, 100]}
          sx={{
            "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
              {
                fontSize,
              },
          }}
        />
      </Box>
    </ThemeProvider>
  );
};

export default UserPurchaseHistory;
