import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Grid,
  Tooltip,
  IconButton,
  ThemeProvider,
  createTheme,
  useMediaQuery,
  responsiveFontSizes,
  TablePagination,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { Delete as DeleteIcon, Edit as EditIcon } from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  Deletetransaction,
  fetchTransactionData,
  SetisShowModal,
  setUserData,
} from "../../Store/transactionHistory/transactionHistorySlice";
import Loader from "../../Component/Loader/Loader";
import EditTrans from "../../Component/Modal/EditTrans/EditTrans";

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

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day}-${month}-${year}`;
};

const TransactionHistory = () => {
  const dispatch = useDispatch();
  const { UserData } = useSelector((state) => state.transaction);
  const isEditModalOpen = useSelector((state) => state.transaction.isShowModal);
  const handalEdit = (user) => {
    dispatch(setUserData(user));
    dispatch(SetisShowModal(true));
  };
  const transitionData = useSelector(
    (state) => state.transaction.transitionData
  );
  const loading = useSelector((state) => state.transaction.loading);
  const today = new Date();
  const getDateAfterDays = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date;
  };

  const [filter, setFilter] = useState("");
  const [startDate, setStartDate] = useState(
    getDateAfterDays(-7).toISOString().split("T")[0]
  );

  const [endDate, setEndDate] = useState(today.toISOString().split("T")[0]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const isMd = useMediaQuery(theme.breakpoints.down("md"));
  const fontSize = isXs ? "0.65rem" : isMd ? "0.75rem" : "0.85rem";
  const [selectedItemTypeFilter, setSelectedItemTypeFilter] = useState("");

  useEffect(() => {
    dispatch(fetchTransactionData());
  }, [dispatch]);
  const handleItemTypeFilterChange = (event) => {
    setSelectedItemTypeFilter(event.target.value);
    setPage(0);
  };

  const { filteredData, totalAmountSum } = useMemo(() => {
    let total = 0;

    const filtered = (transitionData || []).filter((row) => {
      const rowDate = new Date(row.createdAt);
      const start = startDate ? new Date(startDate) : null;
      const end = endDate ? new Date(endDate) : null;

      if (start) start.setHours(0, 0, 0, 0);
      if (end) end.setHours(23, 59, 59, 999);

      const withinDateRange =
        (!start || rowDate >= start) && (!end || rowDate <= end);

      const searchStr = filter.toLowerCase();
      const matches =
        row.userId?.name?.toLowerCase().includes(searchStr) ||
        row.userId?.mobile?.toLowerCase().includes(searchStr) ||
        row.amount?.toString().toLowerCase().includes(searchStr);
      const matchesItemTypeFilter =
        !selectedItemTypeFilter || row.userId?.type === selectedItemTypeFilter;

      const isMatch = matches && withinDateRange && matchesItemTypeFilter;

      if (isMatch) {
        total += Number(row.amount) || 0;
      }

      return isMatch;
    });

    return { filteredData: filtered, totalAmountSum: Math.floor(total) };
  }, [filter, startDate, endDate, transitionData, selectedItemTypeFilter]);

  const paginatedData = useMemo(() => {
    const start = page * rowsPerPage;
    return filteredData.slice(start, start + rowsPerPage);
  }, [filteredData, page, rowsPerPage]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleClearFilters = () => {
    setFilter("");
    setStartDate(getDateAfterDays(-7).toISOString().split("T")[0]);
    setEndDate(today.toISOString().split("T")[0]);
  };

  const cellStyles = {
    fontSize,
    wordBreak: "break-word",
    whiteSpace: "nowrap",
  };
  const HandalRemove = (id) => {
    dispatch(Deletetransaction(id));
  };

  return (
    <ThemeProvider theme={theme}>
      {loading && <Loader />}
      <Box className="p-2" style={{ paddingTop: "10px" }}>
        <h1
          className="text-xl p-2 mb-2 text-white font-bold border-b-4 pb-2"
          style={{
            backgroundImage: "linear-gradient(261deg, #032e43, #04739a)",
          }}
        >
          Transaction History
        </h1>

        <Grid container spacing={1} alignItems="center" sx={{ mb: 2 }}>
          <Grid item xs={12} sm={3}>
            <TextField
              size="small"
              label="Search (Name / Mobile / Amount)"
              variant="outlined"
              fullWidth
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              InputProps={{ sx: { fontSize } }}
              InputLabelProps={{ sx: { fontSize } }}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              size="small"
              label="Start Date"
              type="date"
              fullWidth
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true, sx: { fontSize } }}
              InputProps={{ sx: { fontSize } }}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              size="small"
              label="End Date"
              type="date"
              fullWidth
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true, sx: { fontSize } }}
              InputProps={{ sx: { fontSize } }}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>Type</InputLabel>
              <Select
                label="Type"
                value={selectedItemTypeFilter}
                onChange={handleItemTypeFilterChange}
                sx={{ fontSize }}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="Postpaid">
                  <span>Postpaid</span>
                </MenuItem>
                <MenuItem value="Prepaid">
                  <span>Prepaid</span>
                </MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={3}>
            <Button
              variant="outlined"
              color="secondary"
              onClick={handleClearFilters}
              fullWidth
              sx={{ fontSize, height: "40px" }}
            >
              Clear Filters
            </Button>
          </Grid>
          <Grid item xs={12} sm={3}>
            <div className="py-1.5 px-1.5 text-md font-semibold text-black  bg-gray-100 rounded-md shadow">
              Total :{" "}
              <span className=" text-md font-semibold text-green-700">
                {totalAmountSum}
              </span>
            </div>
          </Grid>
        </Grid>

        <Box sx={{ overflowX: "auto" }}>
          <TableContainer
            component={Paper}
            sx={{ borderRadius: 2, minWidth: 600 }}
          >
            <Table size="small">
              <TableHead>
                <TableRow
                  sx={{
                    background: "linear-gradient(261deg, #032e43, #04739a)",
                    color: "white",
                  }}
                >
                  {[
                    "S.No",
                    "User ID",
                    "Name",
                    "Mobile",
                    "Amount",
                    "Type",
                    "Remarks",
                    "Payment ID",
                    "Date",
                    "Action",
                  ].map((head) => (
                    <TableCell
                      key={head}
                      sx={{
                        ...cellStyles,
                        color: "white",
                        fontWeight: "bold",
                      }}
                    >
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredData.length > 0 ? (
                  filteredData
                    .sort(
                      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
                    )
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((row, index) => (
                      <TableRow
                        key={row._id || index}
                        sx={{
                          "&:nth-of-type(odd)": { backgroundColor: "#f5f5f5" },
                          "&:hover": { backgroundColor: "#e3f2fd" },
                        }}
                      >
                        <TableCell sx={cellStyles}>
                          {page * rowsPerPage + index + 1}
                        </TableCell> 
                        <TableCell sx={cellStyles}>
                          {row.userId?.userId || "N/A"}
                        </TableCell>
                        <TableCell sx={cellStyles}>
                          {row.userId?.name || "N/A"}
                        </TableCell>
                        <TableCell sx={cellStyles}>
                          {row.userId?.mobile || "N/A"}
                        </TableCell>
                        <TableCell sx={cellStyles}>{row.amount}</TableCell>
                        <TableCell sx={cellStyles}>
                          {row?.userId?.type}
                        </TableCell>
                        <TableCell sx={cellStyles}>{row.remarks}</TableCell>
                        <TableCell sx={cellStyles}>{row._id || ""}</TableCell>
                        <TableCell sx={cellStyles}>
                          {new Date(row.createdAt).toLocaleDateString("en-GB")}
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
                      colSpan={8}
                      align="center"
                      sx={{ fontSize, py: 2 }}
                    >
                      No data found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            <TablePagination
              component="div"
              count={filteredData.length}
              page={page}
              onPageChange={handleChangePage}
              rowsPerPage={rowsPerPage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              rowsPerPageOptions={[5, 10, 25, 50, 100]}
              labelRowsPerPage="Rows per page:"
            />
          </TableContainer>
        </Box>
      </Box>
      {isEditModalOpen && (
        <EditTrans
          isOpen={isEditModalOpen}
          onClose={() => dispatch(SetisShowModal(false))}
          userData={UserData}
        />
      )}
    </ThemeProvider>
  );
};

export default TransactionHistory;
