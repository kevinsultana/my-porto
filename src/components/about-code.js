import SyntaxCode from "./syntax-code";
import { buildProfileCode } from "@/lib/profile-data";

export default function AboutCode({ dict, socialLinks }) {
  return (
    <article className="max-w-full">
      <SyntaxCode code={buildProfileCode(dict, socialLinks)} />
    </article>
  );
}
