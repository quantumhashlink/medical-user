"use client";

import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Shield, Truck, Clock, Search, ArrowRight, Pill, Heart, Stethoscope } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-accent-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 leading-tight">
                Your Trusted Online <span className="text-primary-600">Pharmacy</span> Platform
              </h1>
              <p className="mt-5 text-lg text-gray-600 leading-relaxed">
                Browse thousands of medicines from verified pharmacy stores. Quality healthcare products delivered safely to your doorstep.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/products">
                  <Button size="lg">
                    Browse Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/stores">
                  <Button variant="outline" size="lg">
                    View Stores
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: Shield, title: "Verified Stores", desc: "All pharmacies are verified and approved by our admin team" },
                { icon: Truck, title: "Fast Delivery", desc: "Quick and reliable delivery to your doorstep" },
                { icon: Clock, title: "24/7 Available", desc: "Shop anytime, anywhere from our extensive catalog" },
                { icon: Search, title: "Easy Search", desc: "Find exactly what you need with powerful search and filters" },
              ].map((feature) => (
                <div key={feature.title} className="text-center p-6 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary-100">
                    <feature.icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900">{feature.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
              <p className="mt-2 text-gray-500">Find the right medicine for your needs</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { icon: Pill, name: "Tablets" },
                { icon: Heart, name: "Heart Care" },
                { icon: Stethoscope, name: "Diagnostics" },
                { icon: Shield, name: "Immunity" },
                { icon: Truck, name: "First Aid" },
                { icon: Clock, name: "Supplements" },
              ].map((cat) => (
                <Link key={cat.name} href={`/products?category=${cat.name.toLowerCase()}`} className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-6 hover:border-primary-300 hover:shadow-sm transition-all">
                  <cat.icon className="h-8 w-8 text-primary-600" />
                  <span className="text-sm font-medium text-gray-700">{cat.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-primary-600">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold text-white">Are you a pharmacy owner?</h2>
            <p className="mt-3 text-primary-100 max-w-md mx-auto">Register your pharmacy on our platform and reach thousands of customers.</p>
            <div className="mt-6">
              <a href="http://localhost:3001/register" className="inline-flex items-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary-600 hover:bg-primary-50 transition-colors">
                Register as Vendor <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
