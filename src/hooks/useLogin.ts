
import { loginUser,logoutUser } from "@/src/api/auth";
import { useMutation,useQueryClient  } from "@tanstack/react-query";
export function useLogin() {
  return useMutation({
    mutationFn: ({
      email,
      password,
    }: {
      email: string;
      password: string;
    }) => loginUser(email, password),
  });
}

export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      queryClient.clear();
    },
  });
}