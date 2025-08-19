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
  ThemeProvider,
  createTheme,
  useMediaQuery,
  responsiveFontSizes,
  TablePagination,
  Button,
} from "@mui/material";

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

const UserRechargeHistory = ({ Data }) => {
  const today = new Date().toISOString().split("T")[0];
  const getDateBeforeDays = (days) => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toISOString().split("T")[0];
  };

  const [startDate, setStartDate] = useState(getDateBeforeDays(7));
  const [endDate, setEndDate] = useState(today);
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const isMd = useMediaQuery(theme.breakpoints.down("md"));
  const fontSize = isXs ? "0.65rem" : isMd ? "0.75rem" : "0.85rem";
  const [mockData, setMockData] = useState(Data || []);

  useEffect(() => {
    setMockData(Data || []);
  }, [Data]);

  const filteredData = useMemo(() => {
    return (mockData || []).filter((row) => {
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

      return matches && withinDateRange;
    });
  }, [filter, startDate, endDate, mockData]);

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
    setStartDate(getDateBeforeDays(7));
    setEndDate(today);
  };

  const cellStyles = {
    fontSize,
    wordBreak: "break-word",
    whiteSpace: "nowrap",
  };

  return (
    <ThemeProvider theme={theme}>
      <Box style={{ paddingTop: "10px" }}>
        <h1
          className="text-xl p-2 mb-2 text-white font-bold border-b-4 pb-2"
          style={{
            backgroundImage: "linear-gradient(261deg, #032e43, #04739a)",
          }}
        >
          Recharge Transactions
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
                    "Name",
                    "Mobile",
                    "Amount",
                    "Remarks",
                    "Payment ID",
                    "Date",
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
                {paginatedData.length > 0 ? (
                  paginatedData
                    .sort(
                      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
                    )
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
                          {row.userId?.name || "N/A"}
                        </TableCell>
                        <TableCell sx={cellStyles}>
                          {row.userId?.mobile || "N/A"}
                        </TableCell>
                        <TableCell sx={cellStyles}>{row.amount}</TableCell>
                        <TableCell sx={cellStyles}>{row.remarks}</TableCell>
                        <TableCell sx={cellStyles}>{row._id}</TableCell>
                        <TableCell sx={cellStyles}>
                          {new Date(row.createdAt).toLocaleDateString("en-GB")}
                        </TableCell>
                      </TableRow>
                    ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={7}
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
    </ThemeProvider>
  );
};

export default UserRechargeHistory;
