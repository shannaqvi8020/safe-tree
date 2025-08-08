import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const HomePage = () => {
  const variations = [
    {
      title: "Variation A",
      subtitle: "Emotional Cost Angle",
      description: "Horror story approach focusing on the emotional and financial devastation of tree work gone wrong",
      route: "/guide",
      color: "border-red-200 hover:border-red-300"
    },
    {
      title: "Variation B", 
      subtitle: "Legal Liability Warning",
      description: "Legal liability focus emphasizing homeowner responsibility and insurance complications",
      route: "/safety",
      color: "border-blue-200 hover:border-blue-300"
    },
    {
      title: "Variation C",
      subtitle: "Neighborhood Warning Story", 
      description: "Community-focused narrative about neighborhood safety and property protection",
      route: "/",
      color: "border-amber-200 hover:border-amber-300"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Tree Service Landing Page Variations
          </h1>
          <p className="text-xl text-gray-600">
            Internal Preview - Select a variation to test
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {variations.map((variation) => (
            <Card key={variation.title} className={`transition-all duration-200 ${variation.color}`}>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {variation.title}
                </CardTitle>
                <CardDescription className="text-lg font-semibold text-gray-700">
                  {variation.subtitle}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 leading-relaxed">
                  {variation.description}
                </p>
                <Link to={variation.route}>
                  <Button className="w-full" size="lg">
                    View {variation.title}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500">
            Internal tool for A/B testing and variation comparison
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;