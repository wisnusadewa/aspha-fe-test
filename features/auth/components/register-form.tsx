'use client';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { registerUserSchema, RegisterUserSchemaType } from '@/lib/validator/auth-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const RegisterForm = () => {
  const [showPass, setShowPass] = useState(false);
  const [showCpass, setShowCpass] = useState(false);
  const [users, setUsers] = useState<RegisterUserSchemaType[]>([]);
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(registerUserSchema),
    defaultValues: {
      email: '',
      password: '',
      cPassword: '',
    },
    mode: 'onChange',
  });
  const { control, handleSubmit } = form;

  const onSubmit = (data: RegisterUserSchemaType) => {
    const { email, password, cPassword } = data;
    const newUser = { email, password, cPassword };
    const updateUser = [...users, newUser];

    setUsers(updateUser);
    localStorage.setItem('users', JSON.stringify(updateUser));
    toast.success('register success');

    form.reset();
    router.push('/login');
    console.log(data);
  };

  useEffect(() => {
    const saved = localStorage.getItem('users');
    if (saved) {
      setUsers(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="neomorph w-[343px] h-[420px] md:h-[500px] md:w-[400px]">
      <Form {...form}>
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2 w-full px-[16px] py-16">
          <FormField
            control={control}
            name={'email'}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input className="outline-none" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={'password'}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <div className="flex items-center gap-2 ">
                    <Input type={`${showPass ? 'text' : 'password'}`} className="outline-none" {...field} />
                    <Button type="button" onClick={() => setShowPass((prev) => !prev)} variant={'ghost'} className="cursor-pointer">
                      {showPass ? <EyeOff /> : <Eye />}
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={control}
            name={'cPassword'}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                  <div className="flex items-center gap-2 ">
                    <Input type={`${showCpass ? 'text' : 'password'}`} className="outline-none" {...field} />
                    <Button type="button" onClick={() => setShowCpass((prev) => !prev)} variant={'ghost'} className="cursor-pointer">
                      {showCpass ? <EyeOff /> : <Eye />}
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting ? 'Submiting' : 'Submit'}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default RegisterForm;
