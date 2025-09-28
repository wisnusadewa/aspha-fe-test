import { useQuery } from '@tanstack/react-query';
import { getUsersService } from '../api/use-users-service';
import { UsersResponse } from '../types/user';

export const useGetUsers = (limit: number, skip: number) => {
  return useQuery<UsersResponse | null>({
    queryKey: ['users', limit, skip],
    queryFn: () => getUsersService(limit, skip),
    //   enabled :
  });
};
