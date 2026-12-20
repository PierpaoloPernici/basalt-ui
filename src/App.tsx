import { useState } from "react";
import { ShowcaseLayout, type ShowcaseTab } from "./showcase/ShowcaseLayout";
import { OverviewSection } from "./showcase/sections/OverviewSection";
import { BrandSection } from "./showcase/sections/BrandSection";
import { ColorsSection } from "./showcase/sections/ColorsSection";
import { TypographySection } from "./showcase/sections/TypographySection";
import { FoundationsSection } from "./showcase/sections/FoundationsSection";
import { ComponentsSection } from "./showcase/sections/ComponentsSection";

export default function App() {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>("overview");

  const handleTabChange = (tab: ShowcaseTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <ShowcaseLayout activeTab={activeTab} onTabChange={handleTabChange}>
      {activeTab === "overview" && <OverviewSection onNavigate={handleTabChange} />}
      {activeTab === "brand" && <BrandSection />}
      {activeTab === "colors" && <ColorsSection />}
      {activeTab === "typography" && <TypographySection />}
      {activeTab === "foundations" && <FoundationsSection />}
      {activeTab === "components" && <ComponentsSection />}
    </ShowcaseLayout>
  );
}
