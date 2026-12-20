class UserPage {
  HOME = '/dashboard';
  PROFILE = '/profile';
  DASHBOARD = '/dashboard';
  MONITOR = '/monitor';
  CREATE_MONITOR = '/monitor/create';
  CREATE_CHECK(monitorId: string) {
    return `/monitor/${monitorId}/checks/create`;
  };
  INCIDENT_DETAILS(monitorId: string, checkId: string, incidentId: string) {
    return `/monitor/${monitorId}/checks/${checkId}/incidents/${incidentId}`
  };
  CHECK_DETAILS(monitorId: string, checkId: string) {
    return `/monitor/${monitorId}/checks/${checkId}`
  };
  MONITOR_DETAILS(monitorId: string) {
    return `/monitor/${monitorId}`;
  }
}

export const USER_PAGE = new UserPage();