'use client';

import { RootState } from '@/app/store/store';
import { Badge } from '@/components/ui/badge';
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import Image from 'next/image';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useGetUsers } from '../hooks/use-get-users';
import { useSearchUser } from '../hooks/use-search-user';

interface UserListProps {
  debounceSearch: string;
}

const UserList = ({ debounceSearch }: UserListProps) => {
  const [page, setPage] = useState(1);
  const limit = 10;
  const skip = (page - 1) * limit;
  const { data: allUser, isLoading: loadingAll, error: allError } = useGetUsers(limit, skip);
  const { data: searchUser, isLoading: searchLoading, error: searchError } = useSearchUser(debounceSearch);
  const newUser = useSelector((state: RootState) => state.addUser.newUser);

  const userData = debounceSearch ? searchUser : allUser;
  const total = debounceSearch ? searchUser?.users.length ?? 0 : allUser?.total ?? 0;
  const totalPage = Math.max(1, Math.ceil(total / limit));

  const range = (start: number, end: number) => {
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };

  const pages = range(Math.max(1, page - 1), Math.min(totalPage, page + 1));
  const allUserIncludeState = [...(userData?.users ?? []), ...newUser];

  if (loadingAll || searchLoading) return <p>loading...</p>;
  if (allError) return <p>error: can't get users</p>;
  if (searchError) return <p>error: search failed</p>;

  return (
    <div className="h-full w-full overflow-y-auto">
      <table className="w-full text-center">
        <thead>
          <tr className="text-xl">
            <th className="border border-black px-2 py-1">Photo</th>
            <th className="border border-black px-2 py-1">Fullname</th>
            <th className="border border-black px-2 py-1">Email</th>
            <th className="border border-black px-2 py-1">Phone Number</th>
          </tr>
        </thead>

        <tbody>
          {allUserIncludeState?.length ? (
            allUserIncludeState?.map((user, idx) => (
              <tr key={idx} className="text-sm">
                <td className="border border-black px-2 py-1">
                  {user.image && (
                    <div className="flex items-center justify-center">
                      <Image src={user?.image} alt={`${user.firstName} ${user.lastName}`} loading="lazy" className="object-contain" height={30} width={30} />
                    </div>
                  )}
                </td>
                <td className="border border-black px-2 py-1  ">
                  <div className="flex gap-2">
                    {user.firstName} {user.lastName}
                    <span>{user.isNew && <Badge variant={'default'}>New</Badge>}</span>
                  </div>
                </td>
                <td className="border border-black px-2 py-1">{user.email}</td>
                <td className="border border-black px-2 py-1">{user.phone}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={4} className="p-4 text-center">
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {debounceSearch === '' && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious className={`cursor-pointer ${page === 1 ? 'cursor-not-allowed opacity-50' : ''}`} onClick={() => page > 1 && setPage(page - 1)} />
            </PaginationItem>

            {page > 2 && (
              <>
                <PaginationItem>
                  <PaginationLink className="cursor-pointer" onClick={() => setPage(1)}>
                    1
                  </PaginationLink>
                </PaginationItem>

                {page > 3 && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}
              </>
            )}

            {pages?.map((e) => (
              <PaginationItem key={e}>
                <PaginationLink className={`cursor-pointer ${e === page ? 'underline font-semibold' : ''}`} onClick={() => e !== page && setPage(e)}>
                  {e}
                </PaginationLink>
              </PaginationItem>
            ))}

            {page < totalPage - 1 && (
              <>
                {page < totalPage - 2 && (
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                )}
                <PaginationItem>
                  <PaginationLink className="cursor-pointer" onClick={() => setPage(totalPage)}>
                    {totalPage}
                  </PaginationLink>
                </PaginationItem>
              </>
            )}

            <PaginationItem>
              <PaginationNext className={`cursor-pointer ${page === totalPage ? 'cursor-not-allowed opacity-50' : ''}`} onClick={() => page < totalPage && setPage(page + 1)} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
};

export default UserList;
