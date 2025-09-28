'use client';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { loginUserSchema, LoginUserSchemaType, RegisterUserSchemaType } from '@/lib/validator/auth-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

const LoginForm = () => {
  const [showPass, setShowPass] = useState(false);
  const router = useRouter();

  const form = useForm({
    resolver: zodResolver(loginUserSchema),
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'onChange',
  });
  const { control, handleSubmit } = form;

  const onSubmit = (data: LoginUserSchemaType) => {
    const savedUser = localStorage.getItem('users');
    if (!savedUser) {
      toast.error('no user registered');
      return;
    }

    const users: RegisterUserSchemaType[] = JSON.parse(savedUser ?? []);
    const found = users.find((e) => e.email === data.email && e.password === data.password);

    if (!found) {
      toast.error('invalid email or password!');
      return;
    }

    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('currentUser', JSON.stringify({ email: data.email, password: data.password }));

    toast.success('login success');
    form.reset();
    router.replace('/');
    console.log(data);
  };

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (loggedIn) {
      router.replace('/');
    }
  }, [router]);
  return (
    <div className="neomorph w-[343px] h-[343px] md:h-[400px] md:w-[400px]">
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

          <Button disabled={form.formState.isSubmitting} type="submit">
            {form.formState.isSubmitting ? 'Submiting' : 'Submit'}
          </Button>
        </form>
      </Form>

      <div className="flex justify-center items-center gap-2">
        <p className="text-sm">dont have any account?</p>
        <Button variant={'outline'} onClick={() => router.push('/register')}>
          Register
        </Button>
      </div>
    </div>
  );
};

export default LoginForm;
