import { attendanceFactory } from '../../api_factory/modules/attendance'

export const useApiFactory = () => {
  const { $api } = useNuxtApp()
  
  return {
    attendance: attendanceFactory($api)
  }
}
