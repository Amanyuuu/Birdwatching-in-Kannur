import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Clock, Binoculars } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { useState, useEffect } from "react";
import hornbillImg from "@/assets/hornbill.jpg";
import mangroveImg from "@/assets/mangrove.jpg";
import shorebirdsImg from "@/assets/shorebirds.jpg";
import forestImg from "@/assets/forest.jpg";

const AnimatedSection = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const { ref, isVisible } = useScrollAnimation();
  
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Birdwatching = () => {
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    setHeaderVisible(true);
  }, []);

  const forestBirds = [
    "Malabar Grey Hornbill",
    "Great Hornbill (Indian Great Pied Hornbill)",
    "Malabar Parakeet (Blue-winged Parakeet)",
    "White-bellied Treepie",
    "White-bellied Blue Flycatcher",
    "Nilgiri Wood Pigeon",
    "Grey-headed Bulbul",
    "Ceylon Frogmouth",
    "Wayanad Laughingthrush",
    "Rufous Babbler"
  ];

  const shoreBirds = [
    "Pectoral Sandpiper",
    "Caspian Plover",
    "Common Sandpiper",
    "Kentish Plover",
    "Little Stint",
    "Black-winged Stilt"
  ];

  const waterBirds = [
    "Asian Openbill Stork",
    "Whimbrel",
    "Eurasian Curlew",
    "Common Redshank",
    "Marsh Sandpiper",
    "Bar-tailed Godwit",
    "Garganey (a migratory duck)"
  ];

  const raptors = [
    "Osprey",
    "Peregrine Falcon (winter visitor)"
  ];

  const hotspots = [
    {
      name: "Aralam Wildlife Sanctuary",
      description: "Best for Western Ghats endemics",
      species: "Over 150 species recorded",
      ideal: "Ideal for morning forest walks and guided treks",
      icon: "🌳"
    },
    {
      name: "Kottiyoor Wildlife Sanctuary",
      description: "Forests and rivers supporting 179+ species",
      species: "Good for hornbills, flycatchers, and babblers",
      ideal: "Rich biodiversity in dense forests",
      icon: "🦜"
    },
    {
      name: "Kavvayi Backwaters & Mangroves",
      description: "Mangrove-rich ecosystem",
      species: "Excellent for herons, egrets, storks, sandpipers",
      ideal: "Peaceful boat-based birdwatching",
      icon: "🛶"
    },
    {
      name: "Valapattanam River & Backwaters",
      description: "Best for wetland and wading birds",
      species: "Plenty of migratory visitors in winter",
      ideal: "Diverse waterbird habitat",
      icon: "💧"
    },
    {
      name: "Muzhappilangad Beach & Dharmadam Coast",
      description: "A top spot for winter shorebirds",
      species: "Look for sandpipers, plovers, kites during low tide",
      ideal: "Best beach birding location",
      icon: "🏖️"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-nature-green-light via-background to-nature-blue-light">
      {/* Hero Section */}
      <header className="relative bg-nature-green text-primary-foreground py-16 px-4 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${forestImg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className={`container mx-auto max-w-6xl relative z-10 transition-all duration-1000 ${
          headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
        }`}>
          <div className="flex items-center gap-3 mb-4">
            <Binoculars className="h-12 w-12 animate-pulse" />
            <h1 className="text-4xl md:text-6xl font-bold">Birdwatching in Kannur</h1>
          </div>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl">
            Where Nature Meets Wings — A Paradise for Bird Lovers
          </p>
        </div>
      </header>

      <main className="container mx-auto max-w-6xl px-4 py-12 space-y-16">
        {/* Introduction */}
        <AnimatedSection>
          <Card className="border-nature-green/20 hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <CardTitle className="text-3xl">Why Kannur Is Special</CardTitle>
              <CardDescription className="text-base">
                Kannur is a paradise for bird lovers, offering everything from Western Ghats endemics like the Malabar Grey Hornbill to winter visitors like the Pectoral Sandpiper. With forests, mangroves, rivers, and beaches in one district, the variety of birdlife is unmatched.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                From coastal wetlands to the Western Ghats forests, the region supports hundreds of bird species, including many that migrate thousands of kilometres to winter here. The mix of forests, mangroves, rivers, hills, and beaches creates ideal habitats for both resident and migratory birds.
              </p>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Three Environments */}
        <AnimatedSection delay={100}>
          <h2 className="text-3xl font-bold mb-6 text-center">Three Unique Birding Environments</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-nature-brown/30 bg-nature-brown-light/30 hover:scale-105 transition-transform duration-300 hover:shadow-lg group overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img src={forestImg} alt="Hill Forest habitat for endemic birds" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🌲</span>
                  Hill Forest Birds
                </CardTitle>
                <CardDescription>Aralam & Kottiyoor</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Lush evergreen and semi-evergreen forests that shelter rare Western Ghats endemics.
                </p>
              </CardContent>
            </Card>

            <Card className="border-nature-blue/30 bg-nature-blue-light/30 hover:scale-105 transition-transform duration-300 hover:shadow-lg group overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img src={mangroveImg} alt="Mangrove and backwater birding habitat" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🌊</span>
                  Mangrove & Backwater Birds
                </CardTitle>
                <CardDescription>Kavvayi, Valapattanam</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Rich wetlands attracting waders, herons, egrets, and migratory waterbirds.
                </p>
              </CardContent>
            </Card>

            <Card className="border-nature-blue/30 bg-nature-blue-light/30 hover:scale-105 transition-transform duration-300 hover:shadow-lg group overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img src={shorebirdsImg} alt="Coastal shorebird habitat" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🏖️</span>
                  Coastal & Shore Birds
                </CardTitle>
                <CardDescription>Muzhappilangad, Dharmadam</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Winter visitors feed along the shoreline, making the beaches ideal for spotting migratory species.
                </p>
              </CardContent>
            </Card>
          </div>
        </AnimatedSection>

        {/* Bird Species */}
        <AnimatedSection delay={200}>
          <h2 className="text-3xl font-bold mb-6">Major Bird Species of Kannur</h2>
          
          <div className="space-y-6">
            {/* Forest Birds */}
            <Card className="border-nature-green/30">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🦜</span>
                  Western Ghats Forest Species
                </CardTitle>
                <CardDescription>
                  Resident birds you can see year-round — endemic to the Western Ghats
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {forestBirds.map((bird) => (
                    <Badge key={bird} variant="secondary" className="bg-nature-green-light border-nature-green/30">
                      {bird}
                    </Badge>
                  ))}
                </div>
                <p className="mt-4 text-sm text-muted-foreground italic">
                  These species are endemic to the Western Ghats — meaning they are found only in this part of India.
                </p>
              </CardContent>
            </Card>

            {/* Migratory Birds */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2">
                  <span className="text-2xl">✈️</span>
                  Migratory Birds of Kannur
                </h3>
                <p className="text-muted-foreground mb-6">
                  Every year, Kannur's skies welcome thousands of migratory birds from Central Asia, Europe, and Northern India. They arrive mainly between November and March, escaping harsh winters.
                </p>
              </div>

              <Card className="border-nature-blue/30">
                <CardHeader>
                  <CardTitle>Migratory Shorebirds</CardTitle>
                  <CardDescription>Seen on beaches & mudflats</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {shoreBirds.map((bird) => (
                      <Badge key={bird} variant="outline" className="border-nature-blue/50">
                        {bird}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-nature-blue/30">
                <CardHeader>
                  <CardTitle>Migratory Waterbirds</CardTitle>
                  <CardDescription>Seen in backwaters & mangroves</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {waterBirds.map((bird) => (
                      <Badge key={bird} variant="outline" className="border-nature-blue/50">
                        {bird}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-nature-brown/30">
                <CardHeader>
                  <CardTitle>Migratory Raptors</CardTitle>
                  <CardDescription>Birds of prey visiting in winter</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {raptors.map((bird) => (
                      <Badge key={bird} variant="outline" className="border-nature-brown/50">
                        {bird}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <p className="text-sm text-muted-foreground italic bg-muted/30 p-4 rounded-lg">
                These migratory birds rely on Kannur's wetlands and coastlines as feeding and resting grounds during their long journeys.
              </p>
            </div>
          </div>
        </AnimatedSection>

        {/* Hotspots */}
        <AnimatedSection delay={300}>
          <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
            <MapPin className="h-8 w-8 text-nature-green" />
            Birdwatching Hotspots in Kannur
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {hotspots.map((spot, index) => (
              <Card key={index} className="hover:shadow-lg hover:scale-105 transition-all duration-300 border-muted group cursor-pointer">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 group-hover:text-nature-green transition-colors">
                    <span className="text-3xl group-hover:scale-110 transition-transform inline-block">{spot.icon}</span>
                    {spot.name}
                  </CardTitle>
                  <CardDescription>{spot.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="text-sm"><strong>Species:</strong> {spot.species}</p>
                  <p className="text-sm text-muted-foreground">{spot.ideal}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </AnimatedSection>

        {/* Best Time */}
        <AnimatedSection delay={400}>
          <Card className="bg-gradient-to-br from-nature-blue-light/50 to-nature-green-light/50 border-nature-green/30">
            <CardHeader>
              <CardTitle className="text-3xl flex items-center gap-3">
                <Clock className="h-8 w-8" />
                Best Time to Spot Birds
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-background/60 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-5 w-5 text-nature-blue" />
                    <h3 className="font-semibold">Peak Season</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">November to March — peak migratory season</p>
                </div>
                <div className="bg-background/60 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-nature-blue" />
                    <h3 className="font-semibold">Morning</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">6–9 AM — maximum bird activity</p>
                </div>
                <div className="bg-background/60 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-nature-blue" />
                    <h3 className="font-semibold">Evening</h3>
                  </div>
                  <p className="text-sm text-muted-foreground">4–6 PM — good for waterbirds and raptors</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Why Birdwatchers Love Kannur */}
        <AnimatedSection delay={500}>
          <Card className="border-nature-green/30 bg-gradient-to-br from-background to-nature-green-light/20">
            <CardHeader>
              <CardTitle className="text-3xl">Why Birdwatchers Love Kannur</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-nature-green text-xl">✓</span>
                  <span><strong>Huge diversity</strong> — from hornbills in the hills to sandpipers on the beach</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-nature-green text-xl">✓</span>
                  <span><strong>Short travel time</strong> between bird habitats</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-nature-green text-xl">✓</span>
                  <span><strong>Safe and peaceful</strong> trails</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-nature-green text-xl">✓</span>
                  <span><strong>Excellent sunrise/sunset lighting</strong> for photography</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-nature-green text-xl">✓</span>
                  <span><strong>Local guides available</strong> near Aralam and Kottiyoor</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </AnimatedSection>

        {/* Summary */}
        <AnimatedSection delay={600}>
        <section className="text-center py-12">
          <div className="bg-nature-green/10 border border-nature-green/30 rounded-lg p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">The Migratory Season Transforms Kannur</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              November to March transforms Kannur into a vibrant hotspot filled with colour, song, and rare sightings. 
              Whether you're a seasoned birder or a curious beginner, Kannur offers an unmatched birdwatching experience 
              where every habitat tells a different story.
            </p>
          </div>
        </section>
        </AnimatedSection>
      </main>

      <footer className="bg-muted py-8 mt-16">
        <div className="container mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground">
          <p>Discover the avian treasures of Kannur, Kerala — where every season brings new wings to the sky.</p>
        </div>
      </footer>
    </div>
  );
};

export default Birdwatching;
