export const merchantInputClassName =
  "rounded-md border border-gray-3 bg-white text-dark placeholder:text-gray-5 w-full py-2.5 px-5 outline-none duration-200 hover:border-gray-4 focus:border-blue focus:ring-2 focus:ring-blue/10 disabled:cursor-not-allowed disabled:bg-gray-1 disabled:text-dark-4 disabled:opacity-100";

export const merchantCompactInputClassName =
  "rounded-md border border-gray-3 bg-white text-dark placeholder:text-gray-5 w-full py-1.5 px-3 text-custom-sm outline-none duration-200 hover:border-gray-4 focus:border-blue focus:ring-2 focus:ring-blue/10 disabled:cursor-not-allowed disabled:bg-gray-1 disabled:text-dark-4 disabled:opacity-100";

export const merchantSelectClassName =
  "w-full appearance-none rounded-md border border-gray-3 bg-white py-2.5 pl-5 pr-9 text-dark outline-none duration-200 hover:border-gray-4 focus:border-blue focus:ring-2 focus:ring-blue/10 disabled:cursor-not-allowed disabled:bg-gray-1 disabled:text-dark-4 disabled:opacity-100";

export function withInputError(base: string, hasError: boolean) {
  return hasError
    ? `${base} border-red focus:border-red focus:ring-red/10`
    : base;
}
