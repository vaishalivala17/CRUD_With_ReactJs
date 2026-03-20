import { getStorageItem, setStorageItem } from './storage';

const employeesKey = 'employees';
const deletedEmployeesKey = 'deletedEmployees';

// Get all active employees
export const getEmployees = () => getStorageItem(employeesKey, []);

// Get all deleted employees
export const getDeletedEmployees = () => getStorageItem(deletedEmployeesKey, []);

// Add new employee
export const addEmployee = (employee) => {
  const employees = getStorageItem(employeesKey, []);
  const newEmployee = {
    id: Date.now(),
    ...employee
  };
  employees.push(newEmployee);
  setStorageItem(employeesKey, employees);
  return newEmployee;
};

// Update employee
export const updateEmployee = (id, updatedData) => {
  const employees = getStorageItem(employeesKey, []);
  const index = employees.findIndex(emp => emp.id === id);
  if (index !== -1) {
    employees[index] = { ...employees[index], ...updatedData };
    setStorageItem(employeesKey, employees);
    return employees[index];
  }
  return null;
};

// Delete employee (move to deleted)
export const deleteEmployee = (id) => {
  const employees = getStorageItem(employeesKey, []);
  const deletedEmployees = getStorageItem(deletedEmployeesKey, []);
  
  const employeeIndex = employees.findIndex(emp => emp.id === id);
  if (employeeIndex !== -1) {
    const [deletedEmployee] = employees.splice(employeeIndex, 1);
    deletedEmployees.push({
      ...deletedEmployee,
      deletedAt: new Date().toISOString()
    });
    
    setStorageItem(employeesKey, employees);
    setStorageItem(deletedEmployeesKey, deletedEmployees);
    return deletedEmployee;
  }
  return null;
};

// Restore deleted employee
export const restoreEmployee = (id) => {
  const employees = getStorageItem(employeesKey, []);
  const deletedEmployees = getStorageItem(deletedEmployeesKey, []);
  
  const deletedIndex = deletedEmployees.findIndex(emp => emp.id === id);
  if (deletedIndex !== -1) {
    const [restoredEmployee] = deletedEmployees.splice(deletedIndex, 1);
    const { deletedAt, ...cleanEmployee } = restoredEmployee;
    employees.push(cleanEmployee);
    
    setStorageItem(employeesKey, employees);
    setStorageItem(deletedEmployeesKey, deletedEmployees);
    return cleanEmployee;
  }
  return null;
};

// Permanently delete employee
export const permanentlyDeleteEmployee = (id) => {
  const deletedEmployees = getStorageItem(deletedEmployeesKey, []);
  const index = deletedEmployees.findIndex(emp => emp.id === id);
  if (index !== -1) {
    deletedEmployees.splice(index, 1);
    setStorageItem(deletedEmployeesKey, deletedEmployees);
    return true;
  }
  return false;
};

// Get employee by ID
export const getEmployeeById = (id) => {
  const employees = getStorageItem(employeesKey, []);
  return employees.find(emp => emp.id === id);
};

// Clear all data
export const clearAllData = () => {
  setStorageItem(employeesKey, []);
  setStorageItem(deletedEmployeesKey, []);
};
