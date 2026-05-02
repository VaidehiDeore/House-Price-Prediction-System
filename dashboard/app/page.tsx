"use client";

import { useState } from "react";
import {
  Home,
  Building2,
  Settings,
  HelpCircle,
  Search,
  Bell,
  MapPin,
  Calculator,
  BarChart3,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from "recharts";

export default function Page() {
  const [form, setForm] = useState({
    area_sqft: 1200,
    bedrooms: 3,
    bathrooms: 2,
    property_age: 5,
    parking: 1,
    location: "Urban",
    furnishing: "Semi-Furnished",
  });

  const [price, setPrice] = useState<string | null>(null);
  const [rawPrice, setRawPrice] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  const impactData = [
    { name: "Area", impact: 92 },
    { name: "Location", impact: 86 },
    { name: "Bedrooms", impact: 68 },
    { name: "Bathrooms", impact: 60 },
    { name: "Furnishing", impact: 48 },
    { name: "Age", impact: 38 },
  ];

  const modelData = [
    { name: "Linear", score: 78 },
    { name: "Tree", score: 86 },
    { name: "Forest", score: 95 },
    { name: "Final", score: 98 },
  ];

  const gaugeData = [{ value: rawPrice ? 78 : 0 }];

  const handleChange = (field: string, value: string | number) => {
    setForm({ ...form, [field]: value });
  };

  const predictPrice = async () => {
    setLoading(true);
    setPrice(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      setPrice(data.formatted_price);
      setRawPrice(data.predicted_price);
    } catch {
      setPrice("Start FastAPI backend first");
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#e7e7e7] p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-[28px] overflow-hidden shadow-2xl flex min-h-[850px]">
        {/* Sidebar */}
        <aside className="w-64 bg-[#08090d] text-white p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-10">
              <div className="bg-white/10 p-3 rounded-2xl">
                <Building2 size={24} />
              </div>
              <div>
                <h2 className="font-semibold">EstateAI</h2>
                <p className="text-xs text-slate-400">Prediction App</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 mb-3">MAIN</p>

            <nav className="space-y-2">
              <SidebarItem icon={<Home size={17} />} label="Dashboard" active />
              <SidebarItem icon={<Calculator size={17} />} label="Prediction" />
              <SidebarItem icon={<BarChart3 size={17} />} label="Analytics" />
              <SidebarItem icon={<MapPin size={17} />} label="Location Impact" />
            </nav>

            <p className="text-xs text-slate-500 mt-8 mb-3">OTHER</p>

            <nav className="space-y-2">
              <SidebarItem icon={<Settings size={17} />} label="Settings" />
              <SidebarItem icon={<HelpCircle size={17} />} label="Help" />
            </nav>
          </div>

          <div className="bg-white text-slate-900 p-4 rounded-2xl">
            <p className="text-sm font-semibold">Need Support?</p>
            <p className="text-xs text-slate-500 mt-1">
              Check FastAPI docs for backend testing.
            </p>
            <button className="mt-3 w-full border rounded-xl py-2 text-sm">
              View Docs
            </button>
          </div>
        </aside>

        {/* Main */}
        <section className="flex-1 p-6 md:p-8">
          {/* Header */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold">
                House Price Prediction Dashboard
              </h1>
              <p className="text-slate-500 mt-1">
                Estimate property prices using ML models
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-3 rounded-full border bg-white">
                <Search size={18} />
              </button>
              <button className="p-3 rounded-full border bg-white">
                <Bell size={18} />
              </button>
              <button className="px-4 py-3 rounded-xl border font-medium">
                Regression Model
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {["Linear", "Random Forest", "FastAPI", "Next.js"].map(
              (item, index) => (
                <button
                  key={item}
                  className={`px-5 py-2 rounded-xl text-sm ${
                    index === 1
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </div>

          {/* Form + Price */}
          <div className="grid xl:grid-cols-3 gap-6">
            {/* Form */}
            <div className="xl:col-span-2 bg-white border rounded-3xl p-6 shadow-sm">
              <h2 className="font-bold text-xl mb-4">Property Details</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <InputBox
                  label="Area"
                  value={form.area_sqft}
                  onChange={(v) => handleChange("area_sqft", Number(v))}
                />

                <InputBox
                  label="Bedrooms"
                  value={form.bedrooms}
                  onChange={(v) => handleChange("bedrooms", Number(v))}
                />

                <InputBox
                  label="Bathrooms"
                  value={form.bathrooms}
                  onChange={(v) => handleChange("bathrooms", Number(v))}
                />

                <InputBox
                  label="Age"
                  value={form.property_age}
                  onChange={(v) => handleChange("property_age", Number(v))}
                />

                <SelectBox
                  label="Parking"
                  value={String(form.parking)}
                  options={[
                    { label: "Available", value: "1" },
                    { label: "No", value: "0" },
                  ]}
                  onChange={(v) => handleChange("parking", Number(v))}
                />

                <SelectBox
                  label="Location"
                  value={form.location}
                  options={[
                    { label: "Urban", value: "Urban" },
                    { label: "Suburban", value: "Suburban" },
                    { label: "Rural", value: "Rural" },
                    { label: "Premium", value: "Premium" },
                  ]}
                  onChange={(v) => handleChange("location", v)}
                />

                <SelectBox
                  label="Furnishing"
                  value={form.furnishing}
                  options={[
                    { label: "Unfurnished", value: "Unfurnished" },
                    { label: "Semi-Furnished", value: "Semi-Furnished" },
                    { label: "Furnished", value: "Furnished" },
                  ]}
                  onChange={(v) => handleChange("furnishing", v)}
                />
              </div>

              <button
                onClick={predictPrice}
                className="mt-6 w-full bg-[#101828] text-white py-4 rounded-2xl font-semibold"
              >
                {loading ? "Predicting..." : "Predict Price"}
              </button>
            </div>

            {/* Price */}
            <div className="bg-white border rounded-3xl p-6 shadow-sm">
              <h2 className="font-bold text-xl mb-4">Price Summary</h2>

              <div className="h-60 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart
                    cx="50%"
                    cy="80%"
                    innerRadius="70%"
                    outerRadius="100%"
                    barSize={14}
                    data={gaugeData}
                    startAngle={180}
                    endAngle={0}
                  >
                    <PolarAngleAxis
                      type="number"
                      domain={[0, 100]}
                      tick={false}
                    />
                    <RadialBar dataKey="value" fill="#101828" />
                  </RadialBarChart>
                </ResponsiveContainer>

                <div className="absolute inset-0 flex flex-col items-center justify-end pb-10">
                  <p className="text-sm text-slate-500">Predicted Price</p>
                  <p className="text-3xl font-bold">{price || "₹--"}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="grid xl:grid-cols-3 gap-6 mt-6">
            <div className="xl:col-span-2 bg-white border rounded-3xl p-6 shadow-sm">
              <h2 className="font-bold text-xl mb-4">Feature Impact</h2>

              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={impactData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="impact" fill="#1f2937" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white border rounded-3xl p-6 shadow-sm">
              <h2 className="font-bold text-xl mb-4">Model Performance</h2>

              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={modelData}>
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#1f2937" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Recent Prediction Records */}
          <div className="bg-white border rounded-3xl p-6 shadow-sm mt-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-xl">Recent Prediction Records</h2>
              <button className="text-sm bg-slate-100 px-4 py-2 rounded-xl">
                Last Week
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-slate-400 border-b">
                  <tr>
                    <th className="text-left py-3">Property</th>
                    <th className="text-left py-3">Location</th>
                    <th className="text-left py-3">Area</th>
                    <th className="text-left py-3">Status</th>
                    <th className="text-left py-3">Predicted Price</th>
                  </tr>
                </thead>

                <tbody>
                  <TableRow
                    type="Residential Flat"
                    location={form.location}
                    area={`${form.area_sqft} Sq.Ft`}
                    status="Completed"
                    price={price || "Pending"}
                  />
                  <TableRow
                    type="Premium Apartment"
                    location="Premium"
                    area="1800 Sq.Ft"
                    status="Sample"
                    price="₹2,15,00,000"
                  />
                  <TableRow
                    type="Suburban Home"
                    location="Suburban"
                    area="1450 Sq.Ft"
                    status="Sample"
                    price="₹96,50,000"
                  />
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

/* Components */

function SidebarItem({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm ${
        active
          ? "bg-white text-black"
          : "text-slate-400 hover:bg-white/10"
      }`}
    >
      {icon}
      {label}
    </div>
  );
}

function InputBox({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="text-sm text-slate-500">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full bg-slate-50 border rounded-xl px-4 py-3"
      />
    </div>
  );
}

function SelectBox({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { label: string; value: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="text-sm text-slate-500">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full bg-slate-50 border rounded-xl px-4 py-3"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function TableRow({
  type,
  location,
  area,
  status,
  price,
}: {
  type: string;
  location: string;
  area: string;
  status: string;
  price: string;
}) {
  return (
    <tr className="border-b last:border-none">
      <td className="py-4 font-medium">{type}</td>
      <td className="py-4">{location}</td>
      <td className="py-4">{area}</td>
      <td className="py-4">
        <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs">
          {status}
        </span>
      </td>
      <td className="py-4 font-bold">{price}</td>
    </tr>
  );
}