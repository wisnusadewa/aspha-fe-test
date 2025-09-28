import { useQuery } from '@tanstack/react-query';
import { searchUserService } from '../api/use-users-service';
import { UsersResponse } from '../types/user';

export const useSearchUser = (search: string) => {
  return useQuery<UsersResponse | null>({
    queryKey: ['users', search],
    queryFn: () => searchUserService(search),
    enabled: !!search,
  });
};
