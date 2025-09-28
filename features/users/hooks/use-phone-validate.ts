import { useMutation } from '@tanstack/react-query';
import { validatePhoneService } from '../api/use-users-service';

export const usePhoneValidate = () => {
  return useMutation({
    mutationFn: (phone: string) => validatePhoneService(phone),
  });
};
