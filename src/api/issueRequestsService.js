import apiClient from './config';

export const IssueRequestsService = {
  createRequest: async (requestData) => {
    try {
      const payload = {
        id: 0,
        departmentId: parseInt(requestData.departmentId),
        locationId: parseInt(requestData.locationId),
        description: requestData.description,
        requestOwner: requestData.requestOwner,
        phoneNumber: requestData.phoneNumber,
        department: requestData.department,
        location: requestData.location
      };

      const response = await apiClient.post('/IssueRequests/CreateRequest', payload);
      return response.data;
    } catch (error) {
      console.error('Error creating request:', error);
      throw error;
    }
  }

  
};

export const getDepartments = async () => {
  const res = await apiClient.get('/api/IssueRequests/GetDepartments');
  return res.data;
};

export const getLocations = async () => {
  const res = await apiClient.get('/api/IssueRequests/GetLocations');
  return res.data;
};

export const getOffices = async () => {
  const res = await apiClient.get('/api/IssueRequests/GetOffices');
  return res.data;
};

export const getTodayRequests = async () => {
  const res = await apiClient.get('/api/IssueRequests/GetTodayRequests');
  return res.data;
};

export const createIssueRequest = async (payload) => {
  const res = await apiClient.post('/api/IssueRequests/CreateRequest', payload);
  return res.data;
};

export const createCustodyRequest = async (payload) => {
  const res = await apiClient.post('/api/IssueRequests/CreateCustodyRequest', payload);
  return res.data;
};

export const createHospitalityRequest = async (payload) => {
  const res = await apiClient.post('/api/IssueRequests/CreateHospitalityRequest', payload);
  return res.data;
};

export const createMeetingRequest = async (payload) => {
  const res = await apiClient.post('/api/IssueRequests/CreateMeeting', payload);
  return res.data;
};


export default IssueRequestsService;
