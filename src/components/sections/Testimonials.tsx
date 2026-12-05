
import { Star, Quote } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  service: string;
  rating: number;
  message: string;
}

import {Suspense} from "react";
import {connection} from "next/server";
import {createPublicClient} from "@/lib/supabase/public";

async function Content() {
 await connection();
 const r=await createPublicClient().from("testimonials").select("id,customer_name,service_name,rating,message").eq("is_published",true).eq("consent_to_publish",true).limit(100);
 if(r.error)throw new Error("Testimoni tidak tersedia");
 const testimonials:Testimonial[]=(r.data??[]).map(x=>({id:String(x.id),name:x.customer_name??"Pelanggan",service:x.service_name??"",rating:x.rating,message:x.message??""}));
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="border-y border-white/5 bg-[#0b0e17] px-6 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">

          <p className="mb-4 text-sm font-semibold tracking-widest text-indigo-400">
            CLIENT TESTIMONIALS
          </p>

          <h2 className="text-4xl font-extrabold">
            Apa Kata Pelanggan?
          </h2>

          <p className="mt-5 text-slate-400">
            Pengalaman pelanggan yang telah
            menggunakan layanan kami.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl border border-white/10 bg-[#10141f] p-8"
            >
              <Quote
                size={32}
                className="mb-5 text-indigo-400"
              />

              <div
                className="mb-5 flex gap-1"
                aria-label={`${item.rating} dari 5 bintang`}
              >
                {Array.from(
                  { length: 5 },
                  (_, index) => (
                    <Star
                      key={index}
                      size={18}
                      className={
                        index < item.rating
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-600"
                      }
                    />
                  )
                )}
              </div>

              <p className="leading-relaxed text-slate-300">
                {item.message}
              </p>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="font-semibold">
                  {item.name}
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  {item.service}
                </p>
              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  );
}

export default function Testimonials(){return <Suspense fallback={null}><Content/></Suspense>}
