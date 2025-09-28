'use client';

import { addUser } from '@/app/store/user-slice';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { CreateUserSchema, userSchema } from '@/lib/validator/user-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';
import { usePhoneValidate } from '../hooks/use-phone-validate';

const UserForm = () => {
  const [open, setOpen] = useState(false);
  const { mutateAsync: validatePhone } = usePhoneValidate();
  const dispatch = useDispatch();

  const form = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    },
  });
  const { control, handleSubmit } = form;

  const onSubmit = async (data: CreateUserSchema) => {
    const { email, firstName, lastName, phone } = data;
    try {
      const validPhone = await validatePhone(data.phone);
      console.log('validPhone?:', validPhone);
      if (!validPhone?.valid) {
        toast.error('phone is not valid');
        return;
      }

      dispatch(
        addUser({
          firstName,
          lastName,
          email,
          phone,
        })
      );
      toast.success('user created successfully!');
      console.log(data);
      form.reset();
      setOpen(false);
    } catch (error) {
      console.log('error:', error);
    }
  };

  return (
    <div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger className="flex justify-center items-center py-1 cursor-pointer" asChild>
          <Button onClick={() => setOpen(true)}>Add user</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add User Form</DialogTitle>
            <DialogDescription></DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
              <FormField
                control={control}
                name={'firstName'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>FirstName</FormLabel>
                    <FormControl>
                      <Input className="outline-none" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={control}
                name={'lastName'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>LastName</FormLabel>
                    <FormControl>
                      <Input className="outline-none" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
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
                name={'phone'}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input className="outline-none" {...field} />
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
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserForm;
