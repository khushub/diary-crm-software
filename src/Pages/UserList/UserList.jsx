import React, { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUsers,
  deleteUser,
  setAddUserModalOpen,
  setEditUserModalOpen,
  setSelectedUser,
  setSearchTerm,
  setUserData,
  setRowsPerPage,
  setPage,
  setusers,
} from "../../Store/User/userSlice";
import AddUserModal from "../../Component/Modal/Adduser/AddUserModal";
import Edituser from "../../Component/Modal/Edituser/Edituser";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Select,
  MenuItem,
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
  LocationOn as LocationOnIcon,
  AccountBalanceWallet as WalletIcon,
  SyncAlt as TypeIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Lock as LockIcon,
} from "@mui/icons-material";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Loader from "../../Component/Loader/Loader";
import Breadcrumb from "../../Component/Breadcrumb/Breadcrumb";
import ChangePasswordModal from "../../Component/Modal/ChangePassword/ChangePasswordModal";
import {
  setId,
  setShowModal,
} from "../../Store/Changepassword/changepassword.slice";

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

const UserList = () => {
  const dispatch = useDispatch();
  const { list, loading, UserData, RowsPerPage, Page, SearchTerm, users } =
    useSelector((state) => state.users);
  const { showModal, Id } = useSelector((state) => state.password);
  const navigate = useNavigate();
  const isEditModalOpen = useSelector((state) => state.users.editUserModalOpen);
  const isAddModalOpen = useSelector((state) => state.users.addUserModalOpen);

  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const isMd = useMediaQuery(theme.breakpoints.down("md"));
  const fontSize = isXs ? "0.65rem" : isMd ? "0.75rem" : "0.85rem";
  const [typeFilter, setTypeFilter] = useState("All");

  const handalEdit = (user) => {
    dispatch(setUserData(user));
    dispatch(setEditUserModalOpen(true));
  };

  const handalchangepss = (Id) => {
    dispatch(setId(Id));
    dispatch(setShowModal(true));
  };
  const handleTypeChange = (userId, newType) => {
    const User = users.find((u) => u._id === userId);
    if (!User) return;
    const Data = {
      mobile: User.mobile,
      name: User.name,
      address: User.address,
      type: newType,
    };
    dispatch(updateUser({ userId, userData: Data }));
  };

  const HandalRemove = (id) => {
    dispatch(deleteUser(id));
  };

  const handleProfileNavigate = (user) => {
    dispatch(setSelectedUser(user));
    navigate(`/userprofile/${user._id}`);
  };

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  useEffect(() => {
    if (list) {
      dispatch(setusers(list));
    }
  }, [list]);

  const filteredUsers = useMemo(() => {
    const term = SearchTerm.toLowerCase();
    return (users || []).filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(term) ||
        user._id.toLowerCase().includes(term) ||
        user.mobile.toLowerCase().includes(term) ||
        user.address.toLowerCase().includes(term) ||
        user.balance.toString().includes(term) ||
        user.type.toLowerCase().includes(term);
      const matchesType =
        typeFilter === "All" ||
        user.type.toLowerCase() === typeFilter.toLowerCase();
      return matchesSearch && matchesType;
    });
  }, [users, SearchTerm, typeFilter]);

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

  const paginatedUsers = useMemo(() => {
    const start = Page * RowsPerPage;
    return filteredUsers.slice(start, start + RowsPerPage);
  }, [filteredUsers, Page, RowsPerPage]);

  return (
    <div>
      <ThemeProvider theme={theme}>
        {loading && <Loader />}
        <Box p={2}>
          <div>
            <Breadcrumb />
          </div>
          <div>
            <h1
              className="text-xl p-2 text-white font-bold border-b-4 pb-2"
              style={{
                backgroundImage: "linear-gradient(261deg, #032e43, #04739a)",
              }}
            >
              User List
            </h1>
          </div>
          <div className="flex mt-2 mb-2 justify-end">
            <button
              onClick={() => dispatch(setAddUserModalOpen(true))}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-3 py-1 rounded text-sm flex items-center gap-1"
            >
              <FaPlus />
              Add User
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
            <Select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              displayEmpty
              size="small"
              sx={{
                minWidth: 150,
                fontSize,
                height: 40,
                "& .MuiSelect-select": {
                  fontSize,
                  padding: "8px 14px",
                },
              }}
            >
              <MenuItem value="All" sx={{ fontSize }}>
                All
              </MenuItem>
              <MenuItem value="Prepaid" sx={{ fontSize }}>
                Prepaid
              </MenuItem>
              <MenuItem value="Postpaid" sx={{ fontSize }}>
                Postpaid
              </MenuItem>
            </Select>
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
                  {[
                    "#",
                    "Name",
                    "User ID",
                    "Phone",
                    "Address",
                    "Balance",
                    "Type",
                    "Actions",
                  ].map((head) => (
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
                {paginatedUsers.map((user, index) => (
                  <TableRow
                    key={user._id}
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
                          onClick={() => handleProfileNavigate(user)}
                          sx={{ cursor: "pointer" }}
                        />
                        <span className="whitespace-nowrap">{user.name}</span>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize }}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <FingerprintIcon fontSize="small" color="action" />
                        {user.userId}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize }}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <PhoneIcon fontSize="small" color="success" />
                        {user.mobile}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize }}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <LocationOnIcon fontSize="small" color="error" />
                        {user.address}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize }}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <WalletIcon
                          fontSize="small"
                          sx={{ color: "#6a1b9a" }}
                        />
                        {user.balance}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize }}>
                      <Box display="flex" alignItems="center" gap={1}>
                        <TypeIcon fontSize="small" sx={{ color: "#00796b" }} />
                        <Select
                          size="small"
                          value={user.type}
                          onChange={(e) =>
                            handleTypeChange(user._id, e.target.value)
                          }
                          sx={{ fontSize, minWidth: 100 }}
                        >
                          <MenuItem value="Prepaid">Prepaid</MenuItem>
                          <MenuItem value="Postpaid">Postpaid</MenuItem>
                        </Select>
                      </Box>
                    </TableCell>
                    <TableCell align="center" sx={{ fontSize }}>
                      <Box display="flex" justifyContent="center" gap={1}>
                        <Tooltip title="Edit">
                          <IconButton
                            color="primary"
                            onClick={() => handalchangepss(user?._id)}
                            size="small"
                          >
                            <LockIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton
                            color="primary"
                            onClick={() => handalEdit(user)}
                            size="small"
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton
                            color="error"
                            onClick={() => HandalRemove(user._id)}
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
            component="div"
            count={filteredUsers.length}
            page={Page}
            onPageChange={handleChangePage}
            rowsPerPage={RowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            rowsPerPageOptions={[5, 10, 25, 50, 100]}
            sx={{ fontSize }}
          />
        </Box>
        {isAddModalOpen && (
          <AddUserModal
            isOpen={isAddModalOpen}
            onClose={() => dispatch(setAddUserModalOpen(false))}
          />
        )}
        {isEditModalOpen && (
          <Edituser
            isOpen={isEditModalOpen}
            onClose={() => dispatch(setEditUserModalOpen(false))}
            userData={UserData}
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

export default UserList;
