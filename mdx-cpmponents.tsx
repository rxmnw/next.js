import type { MDXComponents } from "mdx/types";

export function useMDXComponents(): MDXComponents {
  return {
    h1: (props) => (
      <h1 className="mb-6 text-4xl font-bold text-[#EAF2FF]" {...props} />
    ),
    h2: (props) => (
      <h2 className="mb-4 mt-8 text-2xl font-bold text-[#3987FF]" {...props} />
    ),
    p: (props) => (
      <p className="mb-5 leading-8 text-gray-400" {...props} />
    ),
  };
}