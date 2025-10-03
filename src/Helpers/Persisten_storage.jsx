export const setToken = (key, data) => {
  try {
    localStorage.setItem(key, data);
  } catch (error) {
    console.log("Error in saving token");
  }
};
export const getToken = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.log("Error in getting token");
  }
};
export const removeToken = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.log("Error in removing token");
  }
};
