'use client';

import { useDebounce } from '@/hooks/use-debounce';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import SearchBar from '../../../components/search-bar';
import UserForm from '../components/user-form';
import UserList from '../components/user-list';

const UserSection = () => {
  const [search, setSearch] = useState('');
  const router = useRouter();

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!loggedIn) {
      router.replace('/login');
    }
  }, [router]);

  const debounceSearch = useDebounce(search, 900);

  return (
    <section className="flex flex-col gap-10 mt-10">
      <h3 className="text-3xl text-center font-semibold tracking-wide">User Manager</h3>
      <div className="flex flex-col gap-2 px-10">
        <div className="flex gap-2 w-full">
          <SearchBar setSearch={setSearch} placeholder="search with name or email...." />
          <UserForm />
        </div>

        <UserList debounceSearch={debounceSearch} />
      </div>
    </section>
  );
};

export default UserSection;
