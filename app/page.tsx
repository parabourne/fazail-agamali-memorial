"use client";

import React from 'react';
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa] text-[#2d3436] font-serif selection:bg-amber-100">
      
      {/* ÜST RƏSMİ XƏTT - BAYRAQ RƏNGLƏRİ */}
      <div className="h-1.5 bg-gradient-to-r from-[#1e3799] via-[#eb2f06] to-[#079992]"></div>

      {/* 1. HERO - TƏQDİMAT VƏ FOTO */}
      <header className="py-16 px-6 text-center bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-8 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-b from-slate-200 to-slate-50 rounded-2xl blur opacity-25"></div>
              <div className="relative w-64 h-80 overflow-hidden rounded-3xl border-4 border-white shadow-2xl bg-slate-100">
                <Image 
                  src="/fagamali.jpg" 
                  alt="Fəzail Ağamalı"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  priority
                />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-light tracking-tighter text-[#1e272e] mb-4">
            Fəzail Rəhim oğlu Ağamalı
          </h1>
          
          <p className="text-base md:text-lg text-amber-800 font-sans font-bold tracking-[0.2em] uppercase mb-4">
            Tarix Elmləri Doktoru • Professor • Partiya Sədri
          </p>
          
          <div className="flex items-center justify-center gap-4 text-slate-400 font-sans text-sm tracking-widest uppercase mb-6">
            <span>26 Avqust 1947</span>
            <div className="h-px w-12 bg-slate-200"></div>
            <span>9 Fevral 2026</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            <Badge text="Şöhrət Ordeni" />
            <Badge text="Vətənə Xidmətə Görə (2-ci dərəcə)" />
            <Badge text="Sodrujestvo Ordeni" />
          </div>
        </div>
      </header>

      {/* 2. ƏSAS MƏZMUN - BİOQRAFİYA */}
      <main className="max-w-6xl mx-auto py-20 px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-28">
          {/* Sol Tərəf - Bioqrafiya */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#1e272e] mb-8 border-l-4 border-amber-600 pl-4">Həyatı və Təhsili</h2>
            <div className="space-y-6 text-slate-700 leading-relaxed">
              <p>
                Fəzail Ağamalı 1947-ci ildə Sisian rayonunun Şıxlar kəndində anadan olmuşdur. 1971-ci ildə Bakı Dövlət Universitetinin Tarix fakültəsini bitirmişdir. O, hələ tələbəlik illərindən - 1968-ci ildən etibarən Azərbaycanın azadlığı uğrunda gizli dərnəklərdə fəaliyyət göstərmiş, buna görə SSRİ təhlükəsizlik orqanları tərəfindən təqib olunmuşdur.
              </p>
              <p>
                1980-ci ildə namizədlik, daha sonra isə doktorluq dissertasiyasını müdafiə edərək tarix elmləri doktoru və professor elmi adlarını almışdır. Elmi fəaliyyəti dövründə bir çox universitetdə, o cümlədən Azərbaycan Dövlət İqtisad Universitetində gənc kadrların yetişməsində böyük rol oynamışdır.
              </p>
              <p className="font-sans text-sm bg-slate-50 p-6 rounded-2xl border-l-2 border-slate-200 italic">
                "Beş kitab, üç monoqrafiya və 50-yə yaxın elmi məqalənin müəllifi olan Fəzail Ağamalı, eyni zamanda Prezident İlham Əliyevin fəaliyyətini əks etdirən 12 cildlik sanballı nəşrin redaktorudur."
              </p>
            </div>
          </div>
          
          {/* Sağ Tərəf - Kartlar */}
          <div className="lg:col-span-5 space-y-4">
             <h2 className="text-xl font-bold text-[#1e272e] mb-6">Siyasi Portret</h2>
             <InfoCard title="Ana Vətən Partiyası" value="1990-cı ildən partiyanın təsisçisi və sədri olmuşdur." />
             <InfoCard title="Parlament Fəaliyyəti" value="Milli Məclisin I-VI çağırış deputatı (1995–2024)." />
             <InfoCard title="Dövlət Vəzifəsi" value="1993–1994-cü illərdə Nazir səlahiyyətlərinin icraçısı." />
             <div className="p-6 bg-[#1e272e] text-white rounded-3xl shadow-xl">
               <h4 className="text-amber-500 font-sans text-[10px] font-bold uppercase tracking-widest mb-2">Ailəsi</h4>
               <p className="text-sm leading-relaxed text-slate-300">
                 Ailəli idi, üç övladı (Elçin, Günay, Yalçın) yadigar qalmışdır.
               </p>
             </div>
          </div>
        </div>

        {/* XRONOLOGİYA - MƏLUMATLAR ƏSASINDA */}
        <section className="mb-28">
          <h3 className="text-center font-sans text-xs font-black uppercase tracking-[0.5em] text-slate-300 mb-16">Tarixi Mərhələlər</h3>
          <div className="max-w-4xl mx-auto">
            <TimelineItem year="1988" event="Milli Azadlıq Hərəkatında iştirak etmək üçün Bakıya köçmüşdür." />
            <TimelineItem year="1989" event="Azərbaycan Xalq Cəbhəsinin (AXC) yaradılmasında və proqramının hazırlanmasında iştirak etmişdir." />
            <TimelineItem year="1990" event="Fikir ayrılığı səbəbindən AXC-dən istefa verərək Ana Vətən Partiyasını yaratmışdır." />
            <TimelineItem year="1992" event="Heydər Əliyevin Naxçıvandan Bakıya dəvət edilməsi haqqında bəyanat vermişdir." />
            <TimelineItem year="1993" event="Əmək və əhalinin sosial müdafiəsi nazirinin 1-ci müavini təyin olunmuşdur." />
            <TimelineItem year="2017" event="Prezident İlham Əliyev tərəfindən 'Şöhrət' ordeni ilə təltif edilmişdir." />
            <TimelineItem year="2026" event="9 fevral tarixində Ankarada vəfat etmiş, Ramana qəbiristanlığında dəfn olunmuşdur." />
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="py-20 text-center border-t border-slate-100 bg-white">
        <p className="font-sans text-[10px] font-bold uppercase tracking-[0.4em] text-slate-400">
          Dövlətə Sədaqət, Millətə Xidmət
        </p>
        <div className="w-12 h-px bg-slate-100 mx-auto my-6"></div>
        <p className="text-xs text-slate-400 uppercase tracking-widest font-sans italic">Allah Rəhmət Eləsin</p>
      </footer>
    </div>
  );
}

function Badge({ text }: { text: string }) {
  return (
    <span className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-tight">
      {text}
    </span>
  );
}

function InfoCard({ title, value }: { title: string, value: string }) {
  return (
    <div className="p-6 bg-white border border-slate-100 rounded-3xl">
      <h4 className="text-[10px] font-bold text-amber-700 uppercase tracking-widest mb-1">{title}</h4>
      <p className="text-sm text-slate-700 leading-snug">{value}</p>
    </div>
  );
}

function TimelineItem({ year, event }: { year: string, event: string }) {
  return (
    <div className="flex gap-6 mb-8 group">
      <div className="font-sans font-black text-amber-800 w-16 text-right pt-1">{year}</div>
      <div className="flex-1 pb-6 border-l-2 border-slate-100 pl-8 relative">
        <div className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-white border-2 border-slate-200 group-hover:border-amber-600 transition-colors"></div>
        <p className="text-slate-600 text-sm md:text-base">{event}</p>
      </div>
    </div>
  );
}