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
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  Tooltip,
  IconButton,
} from "@mui/material";
import { Delete as DeleteIcon, Edit as EditIcon } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  Deletesales,
  fetchItemsList,
  fetchSalesData,
  SetModalopen,
  setUserData,
} from "../../Store/SalesHistory/salesHistorySlice";
import Loader from "../../Component/Loader/Loader";
import { FaTimes } from "react-icons/fa";
import EditPurchasehistory from "../../Component/Modal/EditPurchaseHistory/EditPurchasehistory";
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

const SalesHistory = () => {
  const dispatch = useDispatch();
  const { UserData } = useSelector((state) => state.sales);
  const isEditModalOpen = useSelector((state) => state.sales.isModalopen);
  const handalEdit = (user) => {
    dispatch(setUserData(user));
    dispatch(SetModalopen(true));
  };
  const salesData = useSelector((state) => state.sales.salesData);
  const loading = useSelector((state) => state.sales.loading);
  const ItemsList = useSelector((state) => state.sales.ItemsList);
  const today = new Date();
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 7);

  const formatDate = (date) => date.toISOString().split("T")[0];

  const [searchTerm, setSearchTerm] = useState("");
  const [startDate, setStartDate] = useState(formatDate(sevenDaysAgo));
  const [endDate, setEndDate] = useState(formatDate(today));
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [selectedTimeRange, setSelectedTimeRange] = useState("");
  const [selectedItemFilter, setSelectedItemFilter] = useState("");
  const [selectedItemTypeFilter, setSelectedItemTypeFilter] = useState("");

  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const isSm = useMediaQuery(theme.breakpoints.down("md"));
  const fontSize = isXs ? "0.6rem" : isSm ? "0.7rem" : "0.85rem";
  const [Total, setTotal] = useState(0);
  useEffect(() => {
    dispatch(fetchSalesData());
    dispatch(fetchItemsList());
  }, [dispatch]);
  const HandalRemove = (id) => {
    dispatch(Deletesales(id));
  };
  const handleTimeRangeChange = (range) => {
    setSelectedTimeRange(range);
    const now = new Date();
    let newStartDate;
    let newEndDate = formatDate(now);

    switch (range) {
      case "Today":
        newStartDate = formatDate(now);
        break;
      case "Last 7 Days":
        newStartDate = formatDate(new Date(now.setDate(now.getDate() - 7)));
        break;
      case "Last 15 Days":
        newStartDate = formatDate(new Date(now.setDate(now.getDate() - 15)));
        break;
      case "Last 30 Days":
        newStartDate = formatDate(new Date(now.setDate(now.getDate() - 30)));
        break;
      case "Last Month":
        const firstDayOfLastMonth = new Date(
          now.getFullYear(),
          now.getMonth() - 1,
          1
        );
        const lastDayOfLastMonth = new Date(
          now.getFullYear(),
          now.getMonth(),
          0
        );
        newStartDate = formatDate(firstDayOfLastMonth);
        newEndDate = formatDate(lastDayOfLastMonth);
        break;
      default:
        newStartDate = formatDate(sevenDaysAgo);
    }
    setStartDate(newStartDate);
    setEndDate(newEndDate);
    setPage(0);
  };

  const handleItemFilterChange = (event) => {
    setSelectedItemFilter(event.target.value);
    setPage(0);
  };
  const handleItemTypeFilterChange = (event) => {
    setSelectedItemTypeFilter(event.target.value);
    setPage(0);
  };
  const { filteredData, totalSalesAmount, totalSelectedItemAmount } =
    useMemo(() => {
      const lowerSearch = searchTerm.toLowerCase();
      let totalAmountSum = 0;
      let selectedItemAmountSum = 0;

      const filtered = (salesData || []).filter((row) => {
        const userName = row.userId?.name?.toLowerCase() || "";
        const totalAmount = row.totalAmount?.toString() || "";
        const itemsText = row.items
          ?.map(
            (item) =>
              `${item.productId?.name?.toLowerCase() || ""} ${item.price}`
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

        const matchesItemFilter =
          !selectedItemFilter ||
          row.items?.some(
            (item) => item.productId?.name === selectedItemFilter
          );

        const matchesItemTypeFilter =
          !selectedItemTypeFilter ||
          row.paymentType === selectedItemTypeFilter ||
          row.userId?.type === selectedItemTypeFilter;

        const isMatch =
          matchesSearch &&
          isInDateRange &&
          matchesItemFilter &&
          matchesItemTypeFilter;

        if (isMatch) {
          if (!selectedItemFilter) {
            totalAmountSum += row.totalAmount || 0;
          } else {
            row.items?.forEach((item) => {
              if (item.productId?.name === selectedItemFilter) {
                totalAmountSum += (item.price || 0) * (item.quantity || 1);
              }
            });
          }
        }

        return isMatch;
      });

      return {
        filteredData: filtered,
        totalSalesAmount: Math.floor(totalAmountSum),
        // totalSelectedItemAmount: selectedItemAmountSum,
      };
    }, [
      searchTerm,
      startDate,
      endDate,
      salesData,
      selectedItemFilter,
      selectedItemTypeFilter,
    ]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setStartDate(formatDate(sevenDaysAgo));
    setEndDate(formatDate(today));
    setSelectedTimeRange("");
    setSelectedItemFilter("");
    setSelectedItemTypeFilter("");
    setPage(0);
  };

  return (
    <ThemeProvider theme={theme}>
      {loading && <Loader />}
      <Box maxWidth="xl" mx="auto" className="p-2">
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

          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Time Range</InputLabel>
            <Select
              label="Time Range"
              value={selectedTimeRange}
              onChange={(e) => handleTimeRangeChange(e.target.value)}
              sx={{ fontSize }}
            >
              <MenuItem value="Today">Today</MenuItem>
              <MenuItem value="Last 7 Days">Last 7 Days</MenuItem>
              <MenuItem value="Last 15 Days">Last 15 Days</MenuItem>
              <MenuItem value="Last 30 Days">Last 30 Days</MenuItem>
              <MenuItem value="Last Month">Last Month</MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Item Filter</InputLabel>
            <Select
              label="Item Filter"
              value={selectedItemFilter}
              onChange={handleItemFilterChange}
              sx={{ fontSize }}
            >
              <MenuItem value="">All Items</MenuItem>
              {ItemsList &&
                ItemsList.map((item, index) => {
                  return (
                    <MenuItem key={index} value={item.name}>
                      {item.name}
                    </MenuItem>
                  );
                })}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Type</InputLabel>
            <Select
              label="Type"
              value={selectedItemTypeFilter}
              onChange={handleItemTypeFilterChange}
              sx={{ fontSize }}
            >
              <MenuItem value="">All</MenuItem>
              <MenuItem value="cash">
                <span>Cash</span>
              </MenuItem>

              <MenuItem value="Postpaid">
                <span>Postpaid</span>
              </MenuItem>
              <MenuItem value="Prepaid">
                <span>Prepaid</span>
              </MenuItem>
            </Select>
          </FormControl>

          <Button
            variant="outlined"
            color="secondary"
            onClick={handleClearFilters}
            sx={{ fontSize, height: "34px", alignSelf: "center" }}
          >
            Clear Filters
          </Button>
          <div className="py-1.5 px-1.5 text-md font-semibold text-black  bg-gray-100 rounded-md shadow">
            Total :{" "}
            <span className=" text-md font-semibold text-green-700">
              {totalSalesAmount}
            </span>
          </div>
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
                  "UserId",
                  "Items-list",
                  "paymentType",
                  "Date",
                  "Purchase ID",
                  "Total",
                  "Action",
                ].map((head) => (
                  <TableCell
                    key={head}
                    sx={{ color: "white", fontWeight: "bold", fontSize }}
                  >
                    {head}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredData.length > 0 ? (
                filteredData
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((row, index) => (
                    <TableRow key={row._id || index}>
                      <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                        {page * rowsPerPage + index + 1}
                      </TableCell>
                      <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                        {row.userId?.name || row?.cashUser}
                      </TableCell>
                      <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                        {row.userId?._id || "-"}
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
                        {row?.paymentType || ""}
                      </TableCell>
                      <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                        {new Date(row.createdAt).toLocaleDateString("en-GB")}
                      </TableCell>
                      <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                        {row._id}
                      </TableCell>
                      <TableCell sx={{ fontSize, verticalAlign: "top" }}>
                        ₹{row.totalAmount}
                      </TableCell>
                      <TableCell align="center" sx={{ fontSize }}>
                        <Box display="flex" justifyContent="center" gap={1}>
                          <Tooltip title="Edit">
                            <IconButton
                              color="primary"
                              size="small"
                              onClick={() => handalEdit(row)}
                            >
                              <EditIcon />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <IconButton
                              color="error"
                              size="small"
                              onClick={() => HandalRemove(row._id)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={7}
                    align="center"
                    sx={{ fontSize, verticalAlign: "top" }}
                  >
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
          onRowsPerPageChange={(e) => setRowsPerPage(e.target.value)}
          rowsPerPageOptions={[10, 25, 50, 100, 150]}
          sx={{ fontSize }}
        />
      </Box>
      {isEditModalOpen && (
        <EditPurchasehistory
          isOpen={isEditModalOpen}
          onClose={() => dispatch(SetModalopen(false))}
          userData={UserData}
        />
      )}
    </ThemeProvider>
  );
};

export default SalesHistory;
