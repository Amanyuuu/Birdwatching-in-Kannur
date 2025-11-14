import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Binoculars } from "lucide-react";

const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-background to-nature-green-light">
      <div className="text-center space-y-6 p-8">
        <Binoculars className="h-16 w-16 mx-auto text-nature-green" />
        <h1 className="text-4xl font-bold">Kannur Birdwatching Guide</h1>
        <p className="text-xl text-muted-foreground max-w-md">
          Explore the diverse birdlife of Kerala's most rewarding district for birdwatching
        </p>
        <Link to="/birdwatching">
          <Button size="lg" className="mt-4">
            Explore Birdwatching
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Index;
