import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchSalesmen,
  deleteSalesman,
  setSearchTerm,
  setRowsPerPage,
  setPage,
  setAddSalesmanModalOpen,
  setEditSalesmanModalOpen,
  setSalesmanData,
  setSelectedSalesman,
} from "../../Store/salesman/salesmanSlice";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  IconButton,
  Tooltip,
  Box,
  TablePagination,
  ThemeProvider,
  createTheme,
  responsiveFontSizes,
  useMediaQuery,
} from "@mui/material";

import {
  Person as PersonIcon,
  Fingerprint as FingerprintIcon,
  Phone as PhoneIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Lock as LockIcon,
} from "@mui/icons-material";

import { FaPlus } from "react-icons/fa";
import Loader from "../../Component/Loader/Loader";
import Breadcrumb from "../../Component/Breadcrumb/Breadcrumb";
import AddSalesmanModal from "../../Component/Modal/AddSalesman/AddSalesmanModal";
import EditSalesman from "../../Component/Modal/EditSalesman/EditSalesman";
import {
  setId,
  setShowModal,
} from "../../Store/Changepassword/changepassword.slice";
import ChangePasswordModal from "../../Component/Modal/ChangePassword/ChangePasswordModal";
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

const SalesmanList = () => {
  const dispatch = useDispatch();
  const { showModal, Id } = useSelector((state) => state.password);
  const {
    RowsPerPage,
    Page,
    SearchTerm,
    salesmen,
    addSalesmanModalOpen,
    editSalesmanModalOpen,
    loading,
    selectedSalesman,
  } = useSelector((state) => state.salesman);

  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const isMd = useMediaQuery(theme.breakpoints.down("md"));
  const fontSize = isXs ? "0.65rem" : isMd ? "0.75rem" : "0.85rem";

  const handleEdit = (salesman) => {
    dispatch(setSelectedSalesman(salesman));
    dispatch(setEditSalesmanModalOpen(true));
  };

  const handleRemove = (id) => {
    dispatch(deleteSalesman(id));
  };

  useEffect(() => {
    dispatch(fetchSalesmen());
  }, [dispatch]);

  const filteredSalesmen = useMemo(() => {
    const term = SearchTerm.toLowerCase();
    return (salesmen || []).filter((salesman) => {
      return (
        salesman.name.toLowerCase().includes(term) ||
        salesman._id.toLowerCase().includes(term) ||
        salesman.mobile.toLowerCase().includes(term)
      );
    });
  }, [salesmen, SearchTerm]);

  const handleSearchChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
    dispatch(setPage(0));
  };

  const handleChangePage = (_, newPage) => {
    dispatch(setPage(newPage));
  };

  const handleChangeRowsPerPage = (e) => {
    dispatch(setRowsPerPage(parseInt(e.target.value, 10)));
    dispatch(setPage(0));
  };

  const paginatedSalesmen = useMemo(() => {
    const start = Page * RowsPerPage;
    return filteredSalesmen.slice(start, start + RowsPerPage);
  }, [filteredSalesmen, Page, RowsPerPage]);

  const handalchangepss = (Id) => {
    dispatch(setShowModal(true));
    dispatch(setId(Id));
  };
  return (
    <div>
      <ThemeProvider theme={theme}>
        {loading && <Loader />}
        <Box p={2}>
          <Breadcrumb />
          <h1
            className="text-xl p-2 text-white font-bold border-b-4 pb-2"
            style={{
              backgroundImage: "linear-gradient(261deg, #032e43, #04739a)",
            }}
          >
            Salesman List
          </h1>

          <div className="flex mt-2 mb-2 justify-end">
            <button
              onClick={() => dispatch(setAddSalesmanModalOpen(true))}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-3 py-1 rounded text-sm flex items-center gap-1"
            >
              <FaPlus />
              Add Salesman
            </button>
          </div>

          <Box display="flex" justifyContent="space-between" gap={2} mb={2}>
            <TextField
              label="Search"
              variant="outlined"
              size="small"
              value={SearchTerm}
              onChange={handleSearchChange}
              sx={{
                flex: 1,
                fontSize,
                "& .MuiInputBase-root": { fontSize, height: 40 },
                "& .MuiInputLabel-root": { fontSize },
              }}
            />
          </Box>

          <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
            <Table size="small">
              <TableHead>
                <TableRow
                  style={{
                    backgroundImage:
                      "linear-gradient(261deg, #032e43, #04739a)",
                  }}
                >
                  {["#", "Name", "User ID", "Phone", "Actions"].map((head) => (
                    <TableCell
                      key={head}
                      sx={{
                        color: "white",
                        fontWeight: "bold",
                        fontSize,
                        py: 1,
                      }}
                    >
                      {head}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>

              <TableBody>
                {paginatedSalesmen.map((salesman, index) => (
                  <TableRow
                    key={salesman._id}
                    hover
                    sx={{
                      "&:nth-of-type(odd)": { backgroundColor: "#f5f5f5" },
                      "&:hover": { backgroundColor: "#e3f2fd" },
                    }}
                  >
                    <TableCell sx={{ fontSize }}>
                      {Page * RowsPerPage + index + 1}
                    </TableCell>
                    <TableCell sx={{ fontSize }}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <PersonIcon
                          fontSize="small"
                          color="primary"
                          sx={{ cursor: "pointer" }}
                        />
                        <span className="whitespace-nowrap">
                          {salesman.name}
                        </span>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize }}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <FingerprintIcon fontSize="small" color="action" />
                        {salesman.userId}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize }}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <PhoneIcon fontSize="small" color="success" />
                        {salesman.mobile}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize }}>
                      <Box display="flex" gap={1}>
                        <Tooltip title="Edit">
                          <IconButton
                            color="primary"
                            onClick={() => handalchangepss(salesman?._id)}
                            size="small"
                          >
                            <LockIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton
                            onClick={() => handleEdit(salesman)}
                            color="primary"
                            size="small"
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            onClick={() => handleRemove(salesman._id)}
                            color="error"
                            size="small"
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            rowsPerPageOptions={[5, 10, 25, 50, 100]}
            component="div"
            count={filteredSalesmen.length}
            rowsPerPage={RowsPerPage}
            page={Page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Box>
        {addSalesmanModalOpen && (
          <AddSalesmanModal
            isOpen={addSalesmanModalOpen}
            onClose={() => dispatch(setAddSalesmanModalOpen(false))}
          />
        )}
        {editSalesmanModalOpen && (
          <EditSalesman
            isOpen={editSalesmanModalOpen}
            onClose={() => dispatch(setEditSalesmanModalOpen(false))}
            salesmanData={selectedSalesman}
          />
        )}
        {showModal && (
          <ChangePasswordModal
            isOpen={showModal}
            onClose={() => dispatch(setShowModal(false))}
            id={Id}
          />
        )}
      </ThemeProvider>
    </div>
  );
};

export default SalesmanList;
