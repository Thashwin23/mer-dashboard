const { default: clientApi } = require("./ClientApi");
const { handleApiError } = require("./ErrorHandling");

const fetchData = async (endpoint, setStateFn) => {
  try {
    const response = await clientApi.get(endpoint);
    setStateFn(response.data);
  } catch (error) {
    handleApiError(error);
  }
};

export default fetchData;
