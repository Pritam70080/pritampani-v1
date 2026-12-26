import { Container } from "@/components/container";
import { ThemeToggler } from "@/components/theme-toggler";
import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <Container>
      <div className="flex flex-col py-12">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          <Image
            src="/portfolio-image.webp"
            alt="Profile Picture"
            width={100}
            height={100}
            className="rounded-xl mb-4"
          />
          <div>
            <h1 className="text-2xl font-bold text-center">Pritam Subham Pani</h1>
            <p className="text-sm text-muted-foreground">Full-Stack Engineer & AI Engineer</p>
          </div>
        </div>
        <p className="text-md mt-4 text-left text-muted-foreground">
          MCA graduate interested in full-stack development and generative AI. I enjoy building applications involving authentication, AI integration, APIs, and database systems.
        </p>
        <div className="mt-8 flex items-center gap-4">
          <Button className="cursor-pointer border-black text-white ring-1 ring-inset  ring-white/20 bg-linear-to-b from-blue-400 via-blue-500 via-20% to-blue-700 rounded-md hover:via-blue-400 hover:to-blue-500"><FileText />Download CV</Button>
          <ThemeToggler />
        </div>
      </div>
    </Container>
  );
}
