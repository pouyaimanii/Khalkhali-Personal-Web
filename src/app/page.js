"use client";

// import * as React from "react"
import Autoplay from "embla-carousel-autoplay"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

import React, { useRef, useEffect} from "react";





import { Icon } from '@iconify/react';
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"

import Image from "next/image";


import { useState } from "react";




export default function Home() {
    const [isOpen, setIsOpen] = useState(false);














  return (
    <>
      <div className="max-w-[1300px] mx-auto">





        {/* <div className='my-12 flex justify-between  items-center px-4 lg:px-0'>

          
          <Image src="/images/loogo.png" width={150} height={150} alt='logo' />
          <div className='hidden  lg:flex gap-1 items-center justify-center'>
            <a href="#amar" className='font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1'>آمار</a>
            <a href="#exp" className='font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1'>تجربیات</a>
            <a href="#about" className='font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1 whitespace-nowrap'>درباره</a>
            <a href="#contact" className='font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1 whitespace-nowrap'>تماس با من</a>
          </div>


          <div className='flex gap-5 justify-end'>
            <div className='hidden lg:flex items-center gap-3'>
              
              
              <a href="https://www.instagram.com/sadegh__khalkhali_/" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="ant-design:instagram-filled" width={20} height={20} />
              </a>



              <a  href="https://wa.me/989114335702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="basil:whatsapp-solid" width={20} height={20} />
              </a>

              <a href="tel:09031507555" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="mingcute:phone-fill" width={20} height={20} />
              </a>


              <a   href="https://t.me/sadegh_5702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="ic:baseline-telegram" width={20} height={20} />
              </a>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)} className="transition-all duration-300 ease-out h-12 w-12 bg-gradient-to-br border-[2px] border-t1 hover:bg-transparent bg-t1 hover:text-t1  rounded-full flex items-center justify-center text-white font-bold">
              <Icon icon="clarity:menu-line" width={20} height={20} />
            </button>

          </div>


        </div> */}





{/* ---------------------------------------------------------------------------------------- */}

<div className="mb-12 lg:mt-12 mt-7 flex justify-between items-center px-4 lg:px-0 relative">

  {/* لوگو */}
  <Image src="/images/llogo.png" width={180} height={180} alt="logo" />

  {/* لینک‌های دسکتاپ */}
  <div className="hidden lg:flex gap-1 items-center justify-center">
    <a href="#amar" className="font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1">آمار</a>
    <a href="#exp" className="font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1">تجربیات</a>
    <a href="#about" className="font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1 whitespace-nowrap">درباره</a>
    <a href="#contact" className="font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1 whitespace-nowrap">تماس با من</a>
  </div>

  {/* right side */}
  <div className="flex items-center gap-5 relative">

    {/* شبکه‌های اجتماعی دسکتاپ */}
    <div className="hidden lg:flex items-center gap-3">
      {/* همین لینک‌ها مثل بالا */}

        <a href="https://www.instagram.com/sadegh__khalkhali_/" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="ant-design:instagram-filled" width={20} height={20} />
              </a>



              <a  href="https://wa.me/989114335702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="basil:whatsapp-solid" width={20} height={20} />
              </a>

              <a href="tel:09031507555" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="mingcute:phone-fill" width={20} height={20} />
              </a>


              <a   href="https://t.me/sadegh_5702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="ic:baseline-telegram" width={20} height={20} />
              </a>
    </div>

    {/* دکمه موبایل */}
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="h-14 w-14 border-2 border-t1 bg-t1 hover:bg-transparent hover:text-t1 rounded-full flex items-center justify-center text-white z-50 transition-all lg:hidden"
    >
      <Icon icon="clarity:menu-line" width={20} />
    </button>

    {/* موبایل منو */}
    <div
      className={`
        fixed top-0 right-0 h-full w-64 bg-[#06131B]/80 shadow-2xl p-6
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "translate-x-full"}
        flex flex-col gap-6 z-50 lg:hidden
      `}
    >

       <button
    onClick={() => setIsOpen(false)}
    className="self-start mb-4 h-12 w-12 border-2 border-t1 bg-t1 hover:bg-transparent hover:text-t1 rounded-full flex items-center justify-center text-white"
  >
    <Icon icon="ic:baseline-close" width={20} />
  </button>
            <div className="grid grid-cols-1 gap-2">
            <a href="#amar" className='font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1'>آمار</a>
            <div className="h-0 w-full border-[1px] border-t1"></div>
            <a href="#exp" className='font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1'>تجربیات</a>
            <div className="h-0 w-full border-[1px] border-t1"></div>
            <a href="#about" className='font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1 whitespace-nowrap'>درباره</a>
            <div className="h-0 w-full border-[1px] border-t1"></div>
            <a href="#contact" className='font-bold text-t2 text-lg hover:text-t1 rounded-md hover:bg-t1/10 px-4 py-1 whitespace-nowrap'>تماس با من</a>
              </div>
              <div className="flex items-center gap-4 ">
              <a href="https://www.instagram.com/sadegh__khalkhali_/" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="ant-design:instagram-filled" width={20} height={20} />
              </a>



              <a  href="https://wa.me/989114335702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="basil:whatsapp-solid" width={20} height={20} />
              </a>

              <a href="tel:09031507555" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="mingcute:phone-fill" width={20} height={20} />
              </a>


              <a   href="https://t.me/sadegh_5702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="ic:baseline-telegram" width={20} height={20} />
              </a>

              </div>
    </div>
  </div>
</div>






{/* 

        <div className=" flex my-28 ">
          <div className="grid grid-cols-1 gap-10 w-8/12">
            <h3 className="bg-gradient-to-r from-t1 to-t4 bg-clip-text text-transparent font-bold text-xl">به دنیای من خوش آمدید</h3>
            <h3 className="text-t2 text-5xl font-extrabold w-8/12 leading-normal">من <span className="bg-gradient-to-r from-t1 to-t4 bg-clip-text text-transparent">صادق خلخالی</span> هستم  مدرس تیزهوشان</h3>
            
            <p className="text-t3 w-9/12 text-xl leading-10"> صادق خلخالی هستم، معلم پر انرژی و با تجربه در زمینه آموزش دانش‌آموزان تیزهوش. با <span className="bg-gradient-to-r from-t1 to-t4 bg-clip-text text-transparent">۱۲ سال سابقه تدریس</span>، روش‌های نوین و هدفمند آموزش را برای رشد و پرورش ذهن‌های برتر به کار می‌برم. اینجا فضایی است برای یادگیری عمیق، موفقیت تحصیلی و کشف استعدادهای واقعی دانش‌آموزان.</p>
          <div className="flex gap-48">
            <div className='grid grid-cols-1 '>
              <h3 className='text-t2'>مرا پیدا کن</h3>
              <div className='flex items-center gap-3'>
                
                <a href="https://www.instagram.com/sadegh__khalkhali_/" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                  <Icon icon="mdi:instagram" width={20} height={20} />
                </a>


                <a href="https://t.me/sadegh_5702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                  <Icon icon="basil:telegram-outline" width={20} height={20} />
                </a>


                <a href="https://wa.me/989114335702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                  <Icon icon="ic:sharp-whatsapp" width={20} height={20} />
                </a>

                
                <a href="tel:09031507555" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                  <Icon icon="mingcute:phone-line" width={20} height={20} />
                </a>
              </div>
            </div>

            
          </div>
            
          </div>
          <div className="w-4/12">
            <div className="relative w-full flex justify-center items-end bg-[#06131B] p-5 rounded-2xl border-">
                <span className="absolute top-0 left-0 w-20 h-20 border-t-[2px] border-l-[2px] border-t4 rounded-tl-2xl"></span>


                <span className="absolute bottom-0 right-0 w-20 h-20 border-b-[2px] border-r-[2px] border-t1 rounded-br-2xl"></span>



                <div className="relative z-10">
                    <Image src="/images/hiroo.jpg"  alt="hirosection" width={600} height={600} />
                  
                 </div>
            </div>
          </div>

          
        </div> */}


          <div className="flex flex-col lg:flex-row mb-28 lg:mt-28 gap-10 px-4 lg:px-0 ">

            
            <div className="w-full lg:w-8/12 grid grid-cols-1 gap-6 order-2 lg:order-1">
              <h3 className="bg-gradient-to-r from-t1 to-t4 bg-clip-text text-transparent font-bold text-xl lg:text-2xl">به دنیای من خوش آمدید</h3>
              
              <h3 className="text-t2 text-4xl sm:text-5xl font-extrabold w-full lg:w-8/12 leading-snug lg:leading-normal">
                من <span className="bg-gradient-to-r from-t1 to-t4 bg-clip-text text-transparent">صادق خلخالی</span> هستم مدرس تیزهوشان
              </h3>
              
              <p className="text-t3 w-full lg:w-9/12 text-lg sm:text-xl leading-7 sm:leading-10">
                صادق خلخالی هستم، معلم پر انرژی و با تجربه در زمینه آموزش دانش‌آموزان تیزهوش. با <span className="bg-gradient-to-r from-t1 to-t4 bg-clip-text text-transparent">۱۲ سال سابقه تدریس</span>، روش‌های نوین و هدفمند آموزش را برای رشد و پرورش ذهن‌های برتر به کار می‌برم. اینجا فضایی است برای یادگیری عمیق، موفقیت تحصیلی و کشف استعدادهای واقعی دانش‌آموزان.
              </p>

              <div className="flex flex-wrap gap-4 mt-6">
                <h3 className="w-full text-t2 mb-2">مرا پیدا کن</h3>
                <div className="flex gap-3 flex-wrap">
                  <a href="https://www.instagram.com/sadegh__khalkhali_/" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15 hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                    <Icon icon="mdi:instagram" width={20} height={20} />
                  </a>
                  <a href="https://t.me/sadegh_5702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15 hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                    <Icon icon="basil:telegram-outline" width={20} height={20} />
                  </a>
                  <a href="https://wa.me/989114335702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15 hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                    <Icon icon="ic:sharp-whatsapp" width={20} height={20} />
                  </a>
                  <a href="tel:09031507555" className="transition-colors duration-75 ease-out h-11 w-11 bg-gradient-to-br bg-t3/15 hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                    <Icon icon="mingcute:phone-line" width={20} height={20} />
                  </a>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-4/12 flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="relative w-full max-w-md flex justify-center items-end bg-[#06131B] p-5 rounded-2xl">
                
                <span className="absolute top-0 left-0 w-16 h-16 border-t-[2px] border-l-[2px] border-t4 rounded-tl-2xl"></span>
                <span className="absolute bottom-0 right-0 w-16 h-16 border-b-[2px] border-r-[2px] border-t1 rounded-br-2xl"></span>

                <div className="relative z-10 w-full">
                  <Image src="/images/hiroo.jpg" alt="hirosection" width={600} height={600} className="rounded-2xl object-cover" />
                </div>
              </div>
            </div>

          </div>




         <div className='my-48 grid grid-cols-1 gap-8 px-4 md:px-0'>
          <div className='flex justify-start items-center'>
            <h3 className='text-t2 text-3xl font-semibold'>حوزه‌های آموزشی تیزهوشان</h3>

          </div>
          <div className='grid grid-cols-1  md:grid-cols-2 gap-8'>
               <div className="p-[1px] bg-gradient-to-br from-t1 to-t4 rounded-3xl">
                  <div className="grid grid-cols-1 gap-4 bg-foreground backdrop-blur-md px-6 py-5 rounded-3xl shadow-lg">
                 
                    <h3 className="text-t2 text-2xl font-semibold">
                      هوش اجتماعی و هیجانی
                    </h3>

                    <p className="text-t2 text-lg font-medium text-t2/80">
                      ۱۲ سال سابقه
                    </p>

                    <p className="text-t3 mt-3 leading-8 text-base ">
                      کمک به مدیریت هیجانات، تعامل سازنده با دیگران و تقویت مهارت‌های رهبری و همکاری گروهی.
                    </p>
                  </div>
                </div>

                <div className="p-[1px] bg-gradient-to-br from-t1 to-t4 rounded-3xl">
                  <div className="grid grid-cols-1 gap-4 bg-foreground backdrop-blur-md px-6 py-5 rounded-3xl shadow-lg">
                   
                    <h3 className="text-t2 text-2xl font-semibold">
                      هوش تصویری – فضایی
                    </h3>

                
                    <p className="text-t2 text-lg font-medium text-t2/80">
                      ۱۲ سال سابقه
                    </p>

                    <p className="text-t3 mt-3 leading-8 text-base ">
                      تقویت قدرت تصور و تجسم فضایی دانش‌آموزان، کمک به حل مسائل هندسی و مسائل پیچیده ریاضی و علوم.
                    </p>
                  </div>
                </div>

                <div className="p-[1px] bg-gradient-to-br from-t1 to-t4 rounded-3xl">
                  <div className="grid grid-cols-1 gap-4 bg-foreground backdrop-blur-md px-6 py-5 rounded-3xl shadow-lg">
               
                    <h3 className="text-t2 text-2xl font-semibold">
                      هوش منطقی – ریاضی
                    </h3>

                    <p className="text-t2 text-lg font-medium text-t2/80">
                      ۱۲ سال سابقه
                    </p>

                    <p className="text-t3 mt-3 leading-8 text-base ">
                      توسعه تفکر منطقی، تحلیل مسائل و توانایی حل مسائل پیچیده با روش‌های گام‌به‌گام و خلاقانه.
                    </p>
                  </div>
                </div>

                <div className="p-[1px] bg-gradient-to-br from-t1 to-t4 rounded-3xl">
                  <div className="grid grid-cols-1 gap-4 bg-foreground backdrop-blur-md px-6 py-5 rounded-3xl shadow-lg">
              
                    <h3 className="text-t2 text-2xl font-semibold">
                      هوش کلامی – زبانی
                    </h3>

                
                    <p className="text-t2 text-lg font-medium text-t2/80">
                  ۱۲ سال سابقه
                    </p>

                    <p className="text-t3 mt-3 leading-8 text-base ">
                      تقویت مهارت‌های خواندن، نوشتن و بیان دقیق افکار، افزایش درک مفهومی و توانایی ارتباط موثر.
                    </p>
                  </div>
                </div>


         



          </div>


         </div>






{/* 
         
        <div className="flex my-48 gap-12">
      
          <div className="w-5/12 tilt relative p-[1px] perspective transition-transform duration-200 ease-out will-change-transform overflow-hidden"
            onMouseMove={(e) => {
              const card = e.currentTarget;
              const rect = card.getBoundingClientRect();

              const x = e.clientX - rect.left;
              const y = e.clientY - rect.top;

              const rotateY = ((x / rect.width) - 0.5) * 20;
              const rotateX = -((y / rect.height) - 0.5) * 20;

              card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }}
            onMouseLeave={(e) => {
              const card = e.currentTarget;
              card.style.transform = `rotateX(0deg) rotateY(0deg)`;
            }}
          >
            
            <div className="absolute inset-0 rounded-xl p-[1px] bg-gradient-to-br from-t1 to-t4"></div>
            <div className="absolute left-1/2 -bottom-24 h-40 w-64 -translate-x-1/2 -translate-y-1 z-10 bg-cover rounded-full blur-2xl bg-t1 opacity-50"></div>

    
            <div className="relative bg-foreground rounded-xl p-6">
              <Image
                src="/images/mr.jpg"
                alt="user"
                width={600}
                height={600}
                className="rounded-xl"
              />
              
            </div>
          </div>



          <div className="grid grid-cols-1 w-7/12 " id="about">
            <h3 className="bg-gradient-to-r from-t1 to-t4 bg-clip-text text-transparent text-2xl font-bold">
              درباره من
            </h3>
            <h3 className="text-t2 font-bold text-5xl w-9/12 leading-relaxed">راهکارهای استراتژیک برای یادگیری عمیق</h3>
            <h3 className="text-t3 w-10/12 leading-8 font-semibold  text-lg">فلسفه من در آموزش، ترکیبی از دقت علمی، چالش‌های منطقی و جذابیت یادگیری است؛ به گونه‌ای که دانش‌آموز هم به عمق مفاهیم پی ببرد و هم از مسیر یادگیری لذت ببرد.</h3>
            <div className="flex gap-6 items-center">
              <div className="bg-foreground w-6/12 grid grid-cols-1 gap-10  p-8 rounded-2xl  ">
                <div className="flex items-center gap-4 ">
                  <div className="h-16 w-16 bg-gradient-to-br shadow-[0_0_20px_theme(colors.t4)]  from-t1 to-t4 rounded-full flex items-center justify-center text-white font-bold">
                    <Icon icon="streamline-freehand:business-cash-eye" width={20} height={20} />
                  </div>
                  <h3 className="text-t2 font-extrabold text-3xl">خـــلاق</h3>

                </div>
                <p className="text-t3 text-lg w-11/12">روش‌های نوین برای فهم بهتر</p>
              </div>
              <div className="bg-foreground w-6/12 grid grid-cols-1 gap-10  p-8 rounded-2xl">
                <div className="flex items-center gap-4 ">
                  <div className="h-16 w-16 bg-gradient-to-br shadow-[0_0_20px_theme(colors.t4)]  from-t1 to-t4 rounded-full flex items-center justify-center text-white font-bold">
                    <Icon icon="streamline-freehand:business-cash-eye" width={20} height={20} />
                  </div>
                  <h3 className="text-t2 font-extrabold text-3xl">پــر انـرژی</h3>

                </div>
                <p className="text-t3 text-lg w-11/12">ایجاد انگیزه و شور یادگیری</p>
              </div>

            </div>
          </div>




        </div>

 */}

        



<div className="flex flex-col lg:flex-row my-24 lg:my-48 gap-8 lg:gap-12 px-4 lg:px-0 items-center lg:items-start">

  <div className="w-full lg:w-5/12 tilt relative p-[1px] perspective transition-transform duration-200 ease-out will-change-transform overflow-hidden order-1 lg:order-1"
    onMouseMove={(e) => {
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateY = ((x / rect.width) - 0.5) * 20;
      const rotateX = -((y / rect.height) - 0.5) * 20;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }}
    onMouseLeave={(e) => {
      const card = e.currentTarget;
      card.style.transform = `rotateX(0deg) rotateY(0deg)`;
    }}
  >
    <div className="absolute inset-0 rounded-xl p-[1px] bg-gradient-to-br from-t1 to-t4"></div>
    <div className="absolute left-1/2 -bottom-16 sm:-bottom-24 h-32 sm:h-40 w-52 sm:w-64 -translate-x-1/2 -translate-y-1 z-10 bg-cover rounded-full blur-2xl bg-t1 opacity-50"></div>

    <div className="relative bg-foreground rounded-xl p-4 sm:p-6">
      <Image
        src="/images/mr.jpg"
        alt="user"
        width={600}
        height={600}
        className="rounded-xl w-full h-auto"
      />
    </div>
  </div>

  <div className="grid grid-cols-1 w-full lg:w-7/12 order-2 lg:order-2 text-center lg:text-left gap-6" id="about">
    <h3 className="bg-gradient-to-r from-t1 to-t4 bg-clip-text text-transparent text-2xl sm:text-3xl font-bold lg:text-start">
      درباره من
    </h3>
    <h3 className="text-t2 font-bold text-3xl sm:text-4xl md:text-5xl leading-snug sm:leading-relaxed lg:leading-relaxed w-full lg:w-9/12 mx-auto lg:mx-0 lg:text-start">
      راهکارهای استراتژیک برای یادگیری عمیق
    </h3>
    <h3 className="text-t3 font-semibold text-base sm:text-lg md:text-xl leading-7 sm:leading-8 md:leading-9 w-full lg:w-10/12 mx-auto lg:mx-0 lg:text-start">
      فلسفه من در آموزش، ترکیبی از دقت علمی، چالش‌های منطقی و جذابیت یادگیری است؛ به گونه‌ای که دانش‌آموز هم به عمق مفاهیم پی ببرد و هم از مسیر یادگیری لذت ببرد.
    </h3>

    <div className="flex flex-col lg:flex-row gap-6 items-center lg:items-start justify-center lg:justify-start mt-6">

      <div className="bg-foreground w-full sm:w-6/12 grid grid-cols-1 gap-6 p-6 sm:p-8 rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-gradient-to-br shadow-[0_0_20px_theme(colors.t4)] from-t1 to-t4 rounded-full flex items-center justify-center text-white font-bold">
            <Icon icon="streamline-freehand:business-cash-eye" width={20} height={20} />
          </div>
          <h3 className="text-t2 font-extrabold text-2xl sm:text-3xl">خـــلاق</h3>
        </div>
        <p className="text-t3 text-base sm:text-lg w-full text-start">روش‌های نوین برای فهم بهتر</p>
      </div>

     
      <div className="bg-foreground w-full sm:w-6/12 grid grid-cols-1 gap-6 p-6 sm:p-8 rounded-2xl">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 bg-gradient-to-br shadow-[0_0_20px_theme(colors.t4)] from-t1 to-t4 rounded-full flex items-center justify-center text-white font-bold">
            <Icon icon="streamline-freehand:business-cash-eye" width={20} height={20} />
          </div>
          <h3 className="text-t2 font-extrabold text-2xl sm:text-3xl">پــر انـرژی</h3>
        </div>
        <p className="text-t3 text-base sm:text-lg w-full text-start">ایجاد انگیزه و شور یادگیری</p>
      </div>
    </div>
  </div>

</div>




{/* 
        <div className='grid grid-cols-1 justify-items-center items-center my-24'>
          <h3>وبلاگ و خبر</h3>
          <h3>بالا بردن شخصی مارک تجاری
            از راه های مختلف پرتفوی قدرتمند</h3>
          <div className='grid grid-cols-3 gap-4'>

            <div className='bg-foreground  grid grid-cols-1  w-full h-full rounded-2xl'>
              <div className='w-full flex justify-center items-center h-full'>
                <Image src="/images/product.jpg" alt='product' width={400} height={400} className='rounded-2xl' />
              </div>
              <div className='px-4 py-5 grid grid-cols-1 gap-4'>
                <div className='flex justify-between items-center gap-2 '>

                  <div className='flex items-center gap-1 text-t3'>
                    <Icon icon="ei:user" className="text-t1" width={30} height={30} />
                    <h3 className='text-t1'>مدرس : صادق خلخالی</h3>
                  </div>

                  <div className="bg-t1/10 flex justify-center items-center rounded-lg gap-1 p-[3px] px-2">
                  <Icon icon="noto:fire" height={18} width={18} className=" text-t4" />
                  <h3 className="text-[#FF3F3A]">پرطرفدار</h3>
 
                  </div>

                </div>
                <h3 className='text-t2 font-bold'>آخرین بینش در توسعه فناوری</h3>
                <h3 className='text-t2/80 '>آموزش کد نویسی سریع تروتمیز تر با قدرت هوش مصنوعی.</h3>
                
                
            
                
                
                
                <div className="flex justify-between items-center">
                  <div className="bg-t1/10 flex justify-center items-center rounded-lg gap-1 p-[4px] px-2">
                  <Icon icon="majesticons:timer-line" height={18} width={18} className="mb-1 text-t4" />
                  <h3 className="text-t4">20:00:30</h3>
 
                  </div>
                  <h3 className="text-white"><span className="font-semibold">4,900,000</span> تومان</h3>

                </div>

              </div>
            </div>
            
            
            
            
            
               <div className='bg-foreground  grid grid-cols-1  w-full h-full rounded-2xl'>
              <div className='w-full flex justify-center items-center h-full'>
                <Image src="/images/product.jpg" alt='product' width={400} height={400} className='rounded-2xl' />
              </div>
              <div className='px-4 py-5 grid grid-cols-1 gap-4'>
                <div className='flex justify-start gap-2 '>
                  <div className='flex items-center gap-2 text-t3'>
                    <Icon icon="meteor-icons:user" width={15} height={15} />
                    <h3 className='text-t3'>خلخالی</h3>
                  </div>

                </div>
                <h3 className='text-t2 font-bold'>آخرین بینش در توسعه فناوری</h3>

                <div className='flex justify-center items-center p-3   rounded-full w-1/2 gap-2 text-t2 border-[1px] border-t2'>
                  <h3 className=''>بیشتر بخوانید</h3>
                  <Icon icon="fluent:arrow-left-16-filled" width={20} height={20} />

                </div>
              </div>
            </div>




               <div className='bg-foreground  grid grid-cols-1  w-full h-full rounded-2xl'>
              <div className='w-full flex justify-center items-center h-full'>
                <Image src="/images/product.jpg" alt='product' width={400} height={400} className='rounded-2xl' />
              </div>
              <div className='px-4 py-5 grid grid-cols-1 gap-4'>
                <div className='flex justify-start gap-2 '>
                  <div className='flex items-center gap-2 text-t3'>
                    <Icon icon="meteor-icons:user" width={15} height={15} />
                    <h3 className='text-t3'>خلخالی</h3>
                  </div>

                </div>
                <h3 className='text-t2 font-bold'>آخرین بینش در توسعه فناوری</h3>

                <div className='flex justify-center items-center p-3   rounded-full w-1/2 gap-2 text-t2 border-[1px] border-t2'>
                  <h3 className=''>بیشتر بخوانید</h3>
                  <Icon icon="fluent:arrow-left-16-filled" width={20} height={20} />

                </div>
              </div>
            </div>

          </div>

        </div>




 */}



{/* 
<div className="grid grid-cols-1 justify-items-center items-center my-12 px-4 md:my-24">
  <h3 className="text-3xl md:text-3xl font-bold text-center text-white">دوره هــا</h3>
  <h3 className="text-lg md:text-xl text-center text-t4 mt-2 md:mt-4">
    سکوی پرتاب شما به بالاترین جایگاه ها
  </h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 w-full">
   
    <div className="bg-foreground grid grid-cols-1 w-full rounded-2xl overflow-hidden">
      <div className="w-full flex justify-center items-center h-60 md:h-72 lg:h-80">
        <Image src="/images/ok.png" alt="product" width={400} height={400} className="rounded-2xl object-cover" />
      </div>
      <div className="px-4 py-5 grid grid-cols-1 gap-3">
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-1 text-t3">
            <Icon icon="ei:user" className="text-t1" width={30} height={30} />
            <h3 className="text-t1 text-sm md:text-base">مدرس : صادق خلخالی</h3>
          </div>
          <div className="bg-t1/10 flex justify-center items-center rounded-lg gap-1 p-[3px] px-2">
            <Icon icon="noto:fire" height={18} width={18} className="text-t4" />
            <h3 className="text-[#FF3F3A] text-xs md:text-sm">پرطرفدار</h3>
          </div>
        </div>

        <h3 className="text-t2 font-bold text-base md:text-lg">هوش کمپلکس استعداد تحلیلی</h3>
        <h3 className="text-t2/80 text-sm md:text-base">برگزاری دوره هوش کمپلکس و استعداد تحلیلی.</h3>

        <div className="flex justify-between items-center mt-3">
          <div className="bg-t1/10 flex justify-center items-center rounded-lg gap-1 p-[4px] px-2">
            <Icon icon="majesticons:timer-line" height={18} width={18} className="mb-1 text-t4" />
            <h3 className="text-t4 text-xs md:text-sm">1:00:00</h3>
          </div>
          <h3 className="text-white text-sm md:text-base">
            <span className="font-semibold">6,300,000</span> تومان
          </h3>
        </div>
      </div>
    </div>

    
    <div className="bg-foreground grid grid-cols-1 w-full rounded-2xl overflow-hidden">
      <div className="w-full flex justify-center items-center h-60 md:h-72 lg:h-80">
        <Image src="/images/ok3.png" alt="product" width={400} height={400} className="rounded-2xl object-cover" />
      </div>
      <div className="px-4 py-5 grid grid-cols-1 gap-3">
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-1 text-t3">
            <Icon icon="ei:user" className="text-t1" width={30} height={30} />
            <h3 className="text-t1 text-sm md:text-base">مدرس : صادق خلخالی</h3>
          </div>
          <div className="bg-t1/10 flex justify-center items-center rounded-lg gap-1 p-[3px] px-2">
            <Icon icon="noto:fire" height={18} width={18} className="text-t4" />
            <h3 className="text-[#FF3F3A] text-xs md:text-sm">پرطرفدار</h3>
          </div>
        </div>

        <h3 className="text-t2 font-bold text-base md:text-lg">تیزهوشان ششم و نهم</h3>
        <h3 className="text-t2/80 text-sm md:text-base">برگزاری دوره های تیزهوشان ششم و نهم.</h3>

        <div className="flex justify-between items-center mt-3">
          <div className="bg-t1/10 flex justify-center items-center rounded-lg gap-1 p-[4px] px-2">
            <Icon icon="majesticons:timer-line" height={18} width={18} className="mb-1 text-t4" />
            <h3 className="text-t4 text-xs md:text-sm">4:20:00</h3>
          </div>
          <h3 className="text-white text-sm md:text-base">
            <span className="font-semibold">900,000</span> تومان
          </h3>
        </div>
      </div>
    </div>

    
    <div className="bg-foreground grid grid-cols-1 w-full rounded-2xl overflow-hidden">
      <div className="w-full flex justify-center items-center h-60 md:h-72 lg:h-80">
        <Image src="/images/ok2.png" alt="product" width={400} height={400} className="rounded-2xl object-cover" />
      </div>
      <div className="px-4 py-5 grid grid-cols-1 gap-3">
        <div className="flex justify-between items-center gap-2">
          <div className="flex items-center gap-1 text-t3">
            <Icon icon="ei:user" className="text-t1" width={30} height={30} />
            <h3 className="text-t1 text-sm md:text-base">مدرس : صادق خلخالی</h3>
          </div>
          <div className="bg-t1/10 flex justify-center items-center rounded-lg gap-1 p-[3px] px-2">
            <Icon icon="noto:fire" height={18} width={18} className="text-t4" />
            <h3 className="text-[#FF3F3A] text-xs md:text-sm">پرطرفدار</h3>
          </div>
        </div>

        <h3 className="text-t2 font-bold text-base md:text-lg">هوش کمپلکس و استعداد تحلیلی</h3>
        <h3 className="text-t2/80 text-sm md:text-base">آموزش هوش کمپلکس و استعداد تحلیلی در آموزشگاه شیخی.</h3>

        <div className="flex justify-between items-center mt-3">
          <div className="bg-t1/10 flex justify-center items-center rounded-lg gap-1 p-[4px] px-2">
            <Icon icon="majesticons:timer-line" height={18} width={18} className="mb-1 text-t4" />
            <h3 className="text-t4 text-xs md:text-sm">7:50:00</h3>
          </div>
          <h3 className="text-white text-sm md:text-base">
            <span className="font-semibold">1,200,000</span> تومان
          </h3>
        </div>
      </div>
    </div>


  </div>
</div>
 */}



<div className="grid grid-cols-1 justify-items-center items-center my-12 px-4 md:my-24">
  <h3 className="text-3xl md:text-3xl font-bold text-center text-white">دوره هــا</h3>
  <h3 className="text-lg md:text-xl text-center text-t4 mt-2 md:mt-4">
    سکوی پرتاب شما به بالاترین جایگاه ها
  </h3>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6میخوام  mt-8 w-full">
    
    {[ 
      { img: "/images/ok.png", title: "هوش کمپلکس استعداد تحلیلی", desc: "برگزاری دوره هوش کمپلکس و استعداد تحلیلی.", teacher: "صادق خلخالی", time: "1:00:00", price: "6,300,000" },
      { img: "/images/ok3.png", title: "تیزهوشان ششم و نهم", desc: "برگزاری دوره های تیزهوشان ششم و نهم.", teacher: "صادق خلخالی", time: "4:20:00", price: "900,000" },
      { img: "/images/ok2.png", title: "هوش کمپلکس و استعداد تحلیلی", desc: "آموزش هوش کمپلکس و استعداد تحلیلی در آموزشگاه شیخی.", teacher: "صادق خلخالی", time: "7:50:00", price: "1,200,000" }
    ].map((course, index) => (
      <div key={index} className="bg-foreground w-full rounded-2xl overflow-hidden flex flex-col">
        <div className="w-full flex justify-center items-center h-60 sm:h-64 md:h-72 lg:h-80">
          <Image src={course.img} alt={course.title} width={400} height={400} className="rounded-2xl object-cover w-full h-full" />
        </div>
        <div className="px-4 py-5 flex flex-col gap-3">
          <div className="flex justify-between items-center gap-2">
            <div className="flex items-center gap-1 text-t3">
              <Icon icon="ei:user" className="text-t1" width={30} height={30} />
              <h3 className="text-t1 text-sm md:text-base">مدرس : {course.teacher}</h3>
            </div>
            <div className="bg-t1/10 flex justify-center items-center rounded-lg gap-1 p-[3px] px-2">
              <Icon icon="noto:fire" height={18} width={18} className="text-t4" />
              <h3 className="text-[#FF3F3A] text-xs md:text-sm">پرطرفدار</h3>
            </div>
          </div>

          <h3 className="text-t2 font-bold text-base md:text-lg">{course.title}</h3>
          <h3 className="text-t2/80 text-sm md:text-base">{course.desc}</h3>

          <div className="flex justify-between items-center mt-3">
            <div className="bg-t1/10 flex justify-center items-center rounded-lg gap-1 p-[4px] px-2">
              <Icon icon="majesticons:timer-line" height={18} width={18} className="mb-1 text-t4" />
              <h3 className="text-t4 text-xs md:text-sm">{course.time}</h3>
            </div>
            <h3 className="text-white text-sm md:text-base">
              <span className="font-semibold">{course.price}</span> تومان
            </h3>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>







{/* 


        <div className='my-48 grid grid-cols-2 gap-4' id="exp">
          <div className='grid grid-cols-1 gap-6 w-10/12 text-t2'>
            <h3 className='text-4xl font-semibold'>تجربیات</h3>
            <div className='grid grid-cols-1 gap-20'>
            <div className='grid grid-cols-1 gap-3'>
              <h3 className='text-[#13F9FD] '>تجربه</h3>
              <h3 className='text-t2 font-semibold text-3xl'>آموزشگاه کنکوری شیخی</h3>
              <h3 className='text-xl font-bold'>11 سال مدرس تیزهوشان</h3>
              <h3 className='text-t3 font-medium leading-8'>آموزش دانش‌آموزان تیزهوش با متدهای نوین، تمرین حل مسئله و تقویت استعدادهای تحلیلی.</h3>
            </div>
            <div className='grid grid-cols-1 gap-3'>
              <h3 className='text-[#13F9FD] '>تجربه</h3>
              <h3 className='text-t2 font-semibold text-3xl'>مدارس آموزش و پرورش</h3>
              <h3 className='text-xl font-bold'>12 سال سابقه تدریس</h3>
              <h3 className='text-t3 font-medium leading-8'>تدریس دروس عالی به دانش‌آموزان با تمرکز بر پرورش مهارت‌های تحصیلی و تفکر تحلیلی.</h3>
            </div>
            </div>
          </div>




          <div>
            <div className="relative w-full flex justify-center items-end bg-[#06131B] p-5 rounded-2xl border-">
                
                
                <span className="absolute top-0 left-0 w-20 h-20 border-t-[2px] border-l-[2px] border-t4 rounded-tl-2xl"></span>
                <span className="absolute top-0 right-0 w-20 h-20 border-t-[2px] border-r-[2px] border-t4 rounded-tr-2xl"></span>


                <span className="absolute bottom-0 right-0 w-20 h-20 border-b-[2px] border-r-[2px] border-t1 rounded-br-2xl"></span>
                <span className="absolute bottom-0 left-0 w-20 h-20 border-b-[2px] border-l-[2px] border-t1 rounded-bl-2xl"></span>



                <div className="relative z-10">
          
                    <Image className='rounded-3xl' src="/images/01.webp" alt='user' width={1000} height={1000}/>

               
                 </div>
            </div>
          </div>


     

        </div>
 */}




        <div className="my-24 lg:my-48 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-4 px-4 lg:px-0" id="exp">
          {/* متن‌ها */}
          <div className="grid grid-cols-1 gap-6 w-full lg:w-10/12 text-t2 text-center lg:text-right order-2 md:order-1">
            <h3 className="text-3xl sm:text-4xl font-semibold">تجربیات</h3>

            <div className="grid grid-cols-1 gap-12 sm:gap-16 lg:gap-20">
              <div className="grid grid-cols-1 gap-3">
                <h3 className="text-[#13F9FD]">تجربه</h3>
                <h3 className="text-t2 font-semibold text-2xl sm:text-3xl">
                  آموزشگاه کنکوری شیخی
                </h3>
                <h3 className="text-lg sm:text-xl font-bold">
                  11 سال مدرس تیزهوشان
                </h3>
                <h3 className="text-t3 font-medium leading-7 sm:leading-8">
                  آموزش دانش‌آموزان تیزهوش با متدهای نوین، تمرین حل مسئله و تقویت استعدادهای تحلیلی.
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <h3 className="text-[#13F9FD]">تجربه</h3>
                <h3 className="text-t2 font-semibold text-2xl sm:text-3xl">
                  مدارس آموزش و پرورش
                </h3>
                <h3 className="text-lg sm:text-xl font-bold">
                  12 سال سابقه تدریس
                </h3>
                <h3 className="text-t3 font-medium leading-7 sm:leading-8">
                  تدریس دروس عالی به دانش‌آموزان با تمرکز بر پرورش مهارت‌های تحصیلی و تفکر تحلیلی.
                </h3>
              </div>
            </div>
          </div>

          {/* عکس */}
          <div className="flex justify-center lg:justify-start order-1 md:order-2">
            <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-full flex justify-center items-end bg-[#06131B] p-4 sm:p-5 rounded-2xl">
              <span className="absolute top-0 left-0 w-14 sm:w-20 h-14 sm:h-20 border-t-[2px] border-l-[2px] border-t4 rounded-tl-2xl"></span>
              <span className="absolute top-0 right-0 w-14 sm:w-20 h-14 sm:h-20 border-t-[2px] border-r-[2px] border-t4 rounded-tr-2xl"></span>
              <span className="absolute bottom-0 right-0 w-14 sm:w-20 h-14 sm:h-20 border-b-[2px] border-r-[2px] border-t1 rounded-br-2xl"></span>
              <span className="absolute bottom-0 left-0 w-14 sm:w-20 h-14 sm:h-20 border-b-[2px] border-l-[2px] border-t1 rounded-bl-2xl"></span>

              <div className="relative z-10 w-full">
                <Image
                  className="rounded-2xl w-full h-auto"
                  src="/images/users.png"
                  alt="user"
                  width={1000}
                  height={1000}
                />
              </div>
            </div>
          </div>




        </div>



{/* 

        <div className='my-48 grid grid-cols-2 gap-16 '>
          <div className='grid grid-cols-1 gap-6'>
            <h3 className='text-white text-2xl font-semibold my-4'>استعداد تحصیلی</h3>
            <div className='grid grid-cols-1 gap-2'>
              <div className='flex justify-between items-center'>
                <h3 className='text-white'>ریاضی و منطق</h3>
                <h3 className='text-white'>100%</h3>
              </div>
              <Progress value={33} />
            </div>
            <div className='grid grid-cols-1 gap-2'>
              <div className='flex justify-between items-center'>
                <h3 className='text-white'>علوم تجربی</h3>
                <h3 className='text-white'>95%</h3>
              </div>
              <Progress value={95} />
            </div>
            <div className='grid grid-cols-1 gap-2'>
              <div className='flex justify-between items-center'>
                <h3 className='text-white'>خواندن و درک مفاهیم</h3>
                <h3 className='text-white'>97%</h3>
              </div>
              <Progress value={97} />
            </div>
            <div className='grid grid-cols-1 gap-2'>
              <div className='flex justify-between items-center'>
                <h3 className='text-white'>حل مسئله تحلیلی</h3>
                <h3 className='text-white'>99%</h3>
              </div>
              <Progress value={99} />
            </div>

          </div>

          <div className='grid grid-cols-1 gap-6'>
            <h3 className='text-white text-2xl font-semibold my-4'>استعداد تحلیلی</h3>
            <div className='grid grid-cols-1 gap-2'>
              <div className='flex justify-between items-center'>
                <h3 className='text-white'>تفکر منطقی</h3>
                <h3 className='text-white'>95%</h3>
              </div>
              <Progress value={95} />
            </div>
            <div className='grid grid-cols-1 gap-2'>
              <div className='flex justify-between items-center'>
                <h3 className='text-white'>تحلیل داده و اطلاعات</h3>
                <h3 className='text-white'>98%</h3>
              </div>
              <Progress value={98} />
            </div>
            <div className='grid grid-cols-1 gap-2'>
              <div className='flex justify-between items-center'>
                <h3 className='text-white'>استدلال فضایی</h3>
                <h3 className='text-white'>94%</h3>
              </div>
              <Progress value={94} />
            </div>
            <div className='grid grid-cols-1 gap-2'>
              <div className='flex justify-between items-center'>
                <h3 className='text-white'>حل مسئله پیچیده</h3>
                <h3 className='text-white'>97%</h3>
              </div>
              <Progress value={97} />
            </div>

          </div>



        </div>
 */}



<div className="my-24 md:my-48 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 px-4 md:px-0">
  
  {/* ستون اول */}
  <div className="grid grid-cols-1 gap-6">
    <h3 className="text-white text-xl md:text-2xl font-semibold my-2 md:my-4">
      استعداد تحصیلی
    </h3>

    <div className="grid gap-2">
      <div className="flex justify-between items-center text-sm md:text-base">
        <h3 className="text-white">ریاضی و منطق</h3>
        <h3 className="text-white">100%</h3>
      </div>
      <Progress value={100} />
    </div>

    <div className="grid gap-2">
      <div className="flex justify-between items-center text-sm md:text-base">
        <h3 className="text-white">علوم تجربی</h3>
        <h3 className="text-white">95%</h3>
      </div>
      <Progress value={95} />
    </div>

    <div className="grid gap-2">
      <div className="flex justify-between items-center text-sm md:text-base">
        <h3 className="text-white">خواندن و درک مفاهیم</h3>
        <h3 className="text-white">97%</h3>
      </div>
      <Progress value={97} />
    </div>

    <div className="grid gap-2">
      <div className="flex justify-between items-center text-sm md:text-base">
        <h3 className="text-white">حل مسئله تحلیلی</h3>
        <h3 className="text-white">99%</h3>
      </div>
      <Progress value={99} />
    </div>
  </div>

  {/* ستون دوم */}
  <div className="grid grid-cols-1 gap-6">
    <h3 className="text-white text-xl md:text-2xl font-semibold my-2 md:my-4">
      استعداد تحلیلی
    </h3>

    <div className="grid gap-2">
      <div className="flex justify-between items-center text-sm md:text-base">
        <h3 className="text-white">تفکر منطقی</h3>
        <h3 className="text-white">95%</h3>
      </div>
      <Progress value={95} />
    </div>

    <div className="grid gap-2">
      <div className="flex justify-between items-center text-sm md:text-base">
        <h3 className="text-white">تحلیل داده و اطلاعات</h3>
        <h3 className="text-white">98%</h3>
      </div>
      <Progress value={98} />
    </div>

    <div className="grid gap-2">
      <div className="flex justify-between items-center text-sm md:text-base">
        <h3 className="text-white">استدلال فضایی</h3>
        <h3 className="text-white">94%</h3>
      </div>
      <Progress value={94} />
    </div>

    <div className="grid gap-2">
      <div className="flex justify-between items-center text-sm md:text-base">
        <h3 className="text-white">حل مسئله پیچیده</h3>
        <h3 className="text-white">97%</h3>
      </div>
      <Progress value={97} />
    </div>
  </div>
</div>





{/* 
        <div className='bg-foreground px-12 py-8 grid grid-cols-1  rounded-3xl '>
       
          
          
          
          <div className='flex w-full mt-10' id="contact">
          <div className='grid grid-cols-1 gap-2 w-5/12'>
            <h3 className='text-4xl text-t2 font-semibold leading-relaxed'>برای داشتن آینده ای روشن<br></br> با ما تماس بگیرید</h3>

            <div className='grid grid-cols-1 gap-2'>
              
              
              <div className='flex gap-4 items-center'>
                <div className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br  border-[1px] border-t4  rounded-full flex items-center justify-center text-white font-bold">
                  <Icon icon="mdi:instagram" width={20} height={20} />
                </div>
                <div className='grid grid-cols-1 gap-1'>
<h3 className='text-[#BEBEBE]'>اینستاگرام:</h3>
                <h3 className='text-t2'>_sadegh__khalkhali</h3>
                </div>
              </div>

               
              <div className='flex gap-4 items-center'>
                <div className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br  border-[1px] border-t4  rounded-full flex items-center justify-center text-white font-bold">
                  <Icon icon="streamline-plump:phone-remix" width={20} height={20} />
                </div>
                <div className='grid grid-cols-1 gap-1'>
                <h3 className='text-[#BEBEBE]'>شماره همراه:</h3>
                <h3 className='text-t2'>09031507555</h3>
                </div>
              </div>

               
              <div className='flex gap-4 items-center'>
                <div className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br  border-[1px] border-t4  rounded-full flex items-center justify-center text-white font-bold">
                  <Icon icon="akar-icons:location" width={20} height={20} />
                </div>
                <div className='grid grid-cols-1 gap-1'>
                <h3 className='text-[#BEBEBE]'>آدرس:</h3>
                <h3 className='text-t2'>اردبیل ، سه راه دانش ، مجموعه آموزشی خیلی سبز</h3>
                </div>
              </div>


            </div>

          </div>

          <div className='grid grid-cols-1 gap-5 w-7/12'>
            <div className='flex gap-3 items-center'>
              <Input type="text" placeholder="نام و نام خانوادگی" className="border-[#0C1F2E] rounded-xl border-2 placeholder:text-lg placeholder:text-[#A3A5A6] py-7 text-t2" />
              <Input type="text" placeholder="شماره تلفن" className="border-[#0C1F2E] rounded-xl border-2 placeholder:text-lg placeholder:text-[#A3A5A6] py-7 text-t2" />
              

            </div>
            <div className='flex gap-3 items-center'>
              <Input type="text" placeholder="ایمیل" className="border-[#0C1F2E] rounded-xl border-2 placeholder:text-lg placeholder:text-[#A3A5A6] py-7 text-t2" />
              <Input type="text" placeholder="موضوع" className="border-[#0C1F2E] rounded-xl border-2 placeholder:text-lg placeholder:text-[#A3A5A6] py-7 text-t2" />
              

            </div>
            <Textarea placeholder="پیام شما" className="h-48 border-[#0C1F2E] rounded-xl border-2 placeholder:text-lg placeholder:text-[#A3A5A6] text-t2" />
            <Button variant="outline" className="bg-gradient-to-r from-[#13B0FD] text-[#0C1F2E]/90 text-lg font-bold  to-[#13FCFD] rounded-full border-none py-5">ارســـال</Button>


          </div>

          </div>




        </div> */}




  <div className="bg-foreground px-4 sm:px-6 lg:px-12 py-6 sm:py-8 grid grid-cols-1 rounded-3xl">
  
  <div
    className="flex flex-col lg:flex-row w-full mt-10 gap-10"
    id="contact"
  >
    
    
    <div className="grid grid-cols-1 gap-6 w-full lg:w-5/12">
      <h3 className="text-2xl sm:text-3xl lg:text-4xl text-t2 font-semibold leading-relaxed">
        برای داشتن آینده ای روشن
        <br />
        با ما تماس بگیرید
      </h3>

      <div className="grid gap-4">
        
        <div className="flex gap-4 items-center">
          <div className="h-12 w-12 border border-t4 rounded-full flex items-center justify-center text-white">
            <Icon icon="mdi:instagram" width={20} height={20} />
          </div>
          <div className="grid gap-1">
            <h3 className="text-[#BEBEBE] text-sm">اینستاگرام:</h3>
            <h3 className="text-t2">_sadegh__khalkhali</h3>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="h-12 w-12 border border-t4 rounded-full flex items-center justify-center text-white">
            <Icon icon="streamline-plump:phone-remix" width={20} height={20} />
          </div>
          <div className="grid gap-1">
            <h3 className="text-[#BEBEBE] text-sm">شماره همراه:</h3>
            <h3 className="text-t2">09031507555</h3>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="h-12 w-12 border border-t4 rounded-full flex items-center justify-center text-white">
            <Icon icon="akar-icons:location" width={20} height={20} />
          </div>
          <div className="grid gap-1">
            <h3 className="text-[#BEBEBE] text-sm">آدرس:</h3>
            <h3 className="text-t2 leading-relaxed">
              اردبیل ، سه راه دانش ، مجموعه آموزشی خیلی سبز
            </h3>
          </div>
        </div>

      </div>
    </div>

    
    <div className="grid grid-cols-1 gap-5 w-full lg:w-7/12">
      
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          type="text"
          placeholder="نام و نام خانوادگی"
          className="border-[#0C1F2E] rounded-xl border-2 py-6 text-t2"
        />
        <Input
          type="text"
          placeholder="شماره تلفن"
          className="border-[#0C1F2E] rounded-xl border-2 py-6 text-t2"
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          type="text"
          placeholder="ایمیل"
          className="border-[#0C1F2E] rounded-xl border-2 py-6 text-t2"
        />
        <Input
          type="text"
          placeholder="موضوع"
          className="border-[#0C1F2E] rounded-xl border-2 py-6 text-t2"
        />
      </div>

      <Textarea
        placeholder="پیام شما"
        className="h-40 sm:h-48 border-[#0C1F2E] rounded-xl border-2 text-t2"
      />

      <Button
        variant="outline"
        className="bg-gradient-to-r from-[#13B0FD] to-[#13FCFD] text-[#0C1F2E]/90 text-base sm:text-lg font-bold rounded-full border-none py-4 sm:py-5"
      >
        ارســـال
      </Button>

    </div>
  </div>
</div>




{/* 
        <div className='my-48 grid grid-cols-4 gap-5 justify-items-center items-center  ' id="amar">
          
          
 <div className="relative bg-[#031A2A] rounded-3xl p-0">
           
            <div className="absolute top-0 right-0 w-28 h-10 border-t-2 border-r-2 border-t1 rounded-tr-2xl"></div>
            <div className="absolute bottom-0 left-0 w-28 h-10 border-b-2 border-l-2 border-t4 rounded-bl-2xl"></div>
         

            
            <div className="grid grid-cols-1 justify-items-center items-center bg-foreground gap-4 px-24 py-10 rounded-3xl mb-[5px] ml-[5px]">
              <h3 className="text-t2 font-bold text-3xl whitespace-nowrap">3 هزار</h3>
              <h3 className="text-t3 text whitespace-nowrap">کلاس برگزار شده</h3>
            </div>
          </div>



             <div className="relative bg-[#031A2A] rounded-3xl p-0">
     
            <div className="absolute top-0 right-0 w-28 h-10 border-t-2 border-r-2 border-t1 rounded-tr-2xl"></div>
            <div className="absolute bottom-0 left-0 w-28 h-10 border-b-2 border-l-2 border-t4 rounded-bl-2xl"></div>
         
            <div className="grid grid-cols-1 justify-items-center items-center bg-foreground gap-4 px-24 py-10 rounded-3xl mb-[5px] ml-[5px]">
              <h3 className="text-t2 font-bold text-3xl whitespace-nowrap">2 هزار</h3>
              <h3 className="text-t3 text whitespace-nowrap">شاگرد موفق</h3>
            </div>
          </div>






          <div className="relative bg-[#031A2A] rounded-3xl p-0">
   
            <div className="absolute top-0 right-0 w-28 h-10 border-t-2 border-r-2 border-t1 rounded-tr-2xl"></div>
            <div className="absolute bottom-0 left-0 w-28 h-10 border-b-2 border-l-2 border-t4 rounded-bl-2xl"></div>
   
            <div className="grid grid-cols-1 justify-items-center items-center bg-foreground gap-4 px-24 py-10 rounded-3xl mb-[5px] ml-[5px]">
              <h3 className="text-t2 font-bold text-3xl whitespace-nowrap">12</h3>
              <h3 className="text-t3 text whitespace-nowrap">سال تجربه</h3>
            </div>
          </div>

          <div className="relative bg-[#031A2A] rounded-3xl p-0">
            <div className="absolute top-0 right-0 w-28 h-10 border-t-2 border-r-2 border-t1 rounded-tr-2xl"></div>
            <div className="absolute bottom-0 left-0 w-28 h-10 border-b-2 border-l-2 border-t4 rounded-bl-2xl"></div>
            <div className="grid grid-cols-1 justify-items-center items-center bg-foreground gap-4 px-24 py-10 rounded-3xl mb-[5px] ml-[5px]">
              <h3 className="text-t2 font-bold text-3xl whitespace-nowrap">500+</h3>
              <h3 className="text-t3 text whitespace-nowrap">شاگردان رتبه برتر</h3>
            </div>
          </div>


          

        </div> */}



        <div
  className="my-24 sm:my-32 lg:my-48 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center items-center"
  id="amar"
>
  
  {/* کارت */}
  <div className="relative bg-[#031A2A] rounded-3xl p-0 w-full max-w-xs">
    <div className="absolute top-0 right-0 w-24 h-8 border-t-2 border-r-2 border-t1 rounded-tr-2xl"></div>
    <div className="absolute bottom-0 left-0 w-24 h-8 border-b-2 border-l-2 border-t4 rounded-bl-2xl"></div>

    <div className="grid justify-items-center items-center bg-foreground gap-4 px-10 sm:px-16 lg:px-24 py-8 sm:py-10 rounded-3xl mb-[5px] ml-[5px]">
      <h3 className="text-t2 font-bold text-2xl sm:text-3xl whitespace-nowrap">
        3 هزار
      </h3>
      <h3 className="text-t3 whitespace-nowrap text-sm sm:text-base">
        کلاس برگزار شده
      </h3>
    </div>
  </div>

  {/* کارت */}
  <div className="relative bg-[#031A2A] rounded-3xl p-0 w-full max-w-xs">
    <div className="absolute top-0 right-0 w-24 h-8 border-t-2 border-r-2 border-t1 rounded-tr-2xl"></div>
    <div className="absolute bottom-0 left-0 w-24 h-8 border-b-2 border-l-2 border-t4 rounded-bl-2xl"></div>

    <div className="grid justify-items-center items-center bg-foreground gap-4 px-10 sm:px-16 lg:px-24 py-8 sm:py-10 rounded-3xl mb-[5px] ml-[5px]">
      <h3 className="text-t2 font-bold text-2xl sm:text-3xl whitespace-nowrap">
        2 هزار
      </h3>
      <h3 className="text-t3 whitespace-nowrap text-sm sm:text-base">
        شاگرد موفق
      </h3>
    </div>
  </div>

  {/* کارت */}
  <div className="relative bg-[#031A2A] rounded-3xl p-0 w-full max-w-xs">
    <div className="absolute top-0 right-0 w-24 h-8 border-t-2 border-r-2 border-t1 rounded-tr-2xl"></div>
    <div className="absolute bottom-0 left-0 w-24 h-8 border-b-2 border-l-2 border-t4 rounded-bl-2xl"></div>

    <div className="grid justify-items-center items-center bg-foreground gap-4 px-10 sm:px-16 lg:px-24 py-8 sm:py-10 rounded-3xl mb-[5px] ml-[5px]">
      <h3 className="text-t2 font-bold text-2xl sm:text-3xl whitespace-nowrap">
        12
      </h3>
      <h3 className="text-t3 whitespace-nowrap text-sm sm:text-base">
        سال تجربه
      </h3>
    </div>
  </div>

  {/* کارت */}
  <div className="relative bg-[#031A2A] rounded-3xl p-0 w-full max-w-xs">
    <div className="absolute top-0 right-0 w-24 h-8 border-t-2 border-r-2 border-t1 rounded-tr-2xl"></div>
    <div className="absolute bottom-0 left-0 w-24 h-8 border-b-2 border-l-2 border-t4 rounded-bl-2xl"></div>

    <div className="grid justify-items-center items-center bg-foreground gap-4 px-10 sm:px-16 lg:px-24 py-8 sm:py-10 rounded-3xl mb-[5px] ml-[5px]">
      <h3 className="text-t2 font-bold text-2xl sm:text-3xl whitespace-nowrap">
        500+
      </h3>
      <h3 className="text-t3 whitespace-nowrap text-sm sm:text-base">
        شاگردان رتبه برتر
      </h3>
    </div>
  </div>
</div>




      </div>




{/* 
      <div className=' mt-28 bg-[#06131B] grid grid-cols-1 text-t2 w-full'>
        <div className='px-28 mt-28 mb-2'>
        <div className='flex justify-between w-full px-4'>

          <div className='grid justify-items-start gap-10'>
            <Image src="/images/logo.png" alt='logo' width={130} height={130} />
            <h3 className='text-4xl font-semibold w-12/12 leading-relaxed '>
            صادق خلخالی مدرس <spna className='text-t1'>تیزهوشان</spna>
          </h3>

          <div className='flex gap-5 justify-end'>
            <div className='flex items-center gap-3'>
              
              
              <a  href="https://instagram.com/sadegh__khalkhali_" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="mdi:instagram" width={20} height={20} />
              </a>
              
              
              <a href="tel:09114335702" className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="iconamoon:phone-bold" width={20} height={20} />
              </a>
              
              
              <a href="https://wa.me/989114335702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="ic:outline-whatsapp" width={20} height={20} />
              </a>
              
              
              <a  href="https://t.me/sadegh_5702" target="_blank" rel="noopener noreferrer" className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br bg-t3/15  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                <Icon icon="basil:telegram-outline" width={20} height={20} />
              </a>
            
            
            </div>

           

          </div>
          </div>

          <div className='grid justify-items-start gap-5'>
            <h3 className='font-semibold text-2xl mb-6'>لینک سریع</h3>
            <a href="#about">درباره من</a>
            <a href="#contact">تماس با من</a>
            <a href="#exp">تجربیات من</a>
            <a href="#amar">آمار من</a>
         
          </div>

          <div className='grid justify-items-start gap-3'>
            <div>
              <h3 className='font-semibold text-2xl mb-6'>تماس با ما</h3>
              
            </div>
            <div className='grid grid-cols-1 gap-4'>
              <a className='flex gap-2 items-center' href="https://instagram.com/sadegh__khalkhali_" target="_blank" rel="noopener noreferrer">
                <div className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br bg-t3/15 border-t4 border-2  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                  <Icon icon="mdi:instagram" width={20} height={20} />
                </div>
                <h3>sadegh__khalkhali_</h3>
              </a>

              <a className='flex gap-2 items-center' href="tel:09114335702">
                <div className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br bg-t3/15 border-t4 border-2  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                  <Icon icon="iconamoon:phone-bold" width={20} height={20} />
                </div>
                <h3>09114335702</h3>
              </a>



                  <a className='flex gap-2 items-center'  href="https://wa.me/989114335702" target="_blank" rel="noopener noreferrer">
                    <div className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br bg-t3/15 border-t4 border-2 hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                      <Icon icon="ic:outline-whatsapp" width={20} height={20} />
                    </div>
                    <h3>09114335702</h3>
                  </a>

              <a className='flex gap-2 items-center'   href="https://t.me/sadegh_5702" target="_blank" rel="noopener noreferrer">
                <div className="transition-colors duration-75 ease-out h-12 w-12 bg-gradient-to-br bg-t3/15 border-t4 border-2  hover:from-t1 hover:to-t4 rounded-full flex items-center justify-center text-white font-bold">
                  <Icon icon="basil:telegram-outline" width={20} height={20} />
                </div>
                <h3>sadegh_5702@</h3>
              </a>

            </div>
             
          </div>

        </div>
        

      </div>

      <div>

        <div className='h-0 border-[1px] border-[#1D3D6A] mt-16 mb-8 '>

        </div>

       


      </div>

      <div className="px-28 mb-8">

         <div className='flex justify-between items-center'>

        
          <h3>
            ©طراحی و توسعه توسط تیم پلاریس

          </h3>
          <div className='flex gap-8'>
          <h3>سیاست و حفظ حریم</h3>
          <h3>باما تماس بگیرید</h3>
          </div>
      
        </div>
      </div>
      </div> */}




      <div className="mt-28 bg-[#06131B] grid grid-cols-1 text-t2 w-full">

  {/* بخش اصلی فوتر */}
  <div className="px-4 sm:px-8 lg:px-28 mt-20 lg:mt-28 mb-2">
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 w-full">
      
      {/* ستون اول – برند */}
      <div className="grid gap-10 justify-items-center lg:justify-items-start text-center lg:text-right">
        <Image src="/images/llogo.png" alt="logo" width={180} height={180} />

        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-relaxed">
          صادق خلخالی مدرس <span className="text-t1">تیزهوشان</span>
        </h3>

        <div className="flex gap-5 justify-center lg:justify-start">
          <a href="https://instagram.com/sadegh__khalkhali_" target="_blank" className="h-12 w-12 bg-t3/15 rounded-full flex items-center justify-center">
            <Icon icon="mdi:instagram" width={20} height={20} />
          </a>
          <a href="tel:09114335702" className="h-12 w-12 bg-t3/15 rounded-full flex items-center justify-center">
            <Icon icon="iconamoon:phone-bold" width={20} height={20} />
          </a>
          <a href="https://wa.me/989114335702" target="_blank" className="h-12 w-12 bg-t3/15 rounded-full flex items-center justify-center">
            <Icon icon="ic:outline-whatsapp" width={20} height={20} />
          </a>
          <a href="https://t.me/sadegh_5702" target="_blank" className="h-12 w-12 bg-t3/15 rounded-full flex items-center justify-center">
            <Icon icon="basil:telegram-outline" width={20} height={20} />
          </a>
        </div>
      </div>

      {/* ستون دوم – لینک سریع */}
      <div className="grid gap-5 justify-items-center lg:justify-items-start text-center lg:text-right">
        <h3 className="font-semibold text-xl lg:text-2xl mb-4">لینک سریع</h3>
        <a href="#about">درباره من</a>
        <a href="#contact">تماس با من</a>
        <a href="#exp">تجربیات من</a>
        <a href="#amar">آمار من</a>
      </div>

      {/* ستون سوم – تماس */}
      <div className="grid gap-5 justify-items-center lg:justify-items-start text-center lg:text-right">
        <h3 className="font-semibold text-xl lg:text-2xl mb-4">تماس با ما</h3>

        <div className="grid gap-4">
          <a className="flex gap-2 items-center" href="https://instagram.com/sadegh__khalkhali_" target="_blank">
            <Icon icon="mdi:instagram" width={20} height={20} />
            <span>sadegh__khalkhali_</span>
          </a>

          <a className="flex gap-2 items-center" href="tel:09114335702">
            <Icon icon="iconamoon:phone-bold" width={20} height={20} />
            <span>09114335702</span>
          </a>

          <a className="flex gap-2 items-center" href="https://wa.me/989114335702" target="_blank">
            <Icon icon="ic:outline-whatsapp" width={20} height={20} />
            <span>09114335702</span>
          </a>

          <a className="flex gap-2 items-center" href="https://t.me/sadegh_5702" target="_blank">
            <Icon icon="basil:telegram-outline" width={20} height={20} />
            <span>@sadegh_5702</span>
          </a>
        </div>
      </div>

    </div>
  </div>

  {/* خط جداکننده */}
  <div className="border-t border-[#1D3D6A] mt-16 mb-8"></div>

  {/* کپی‌رایت */}
  <div className="px-4 sm:px-8 lg:px-28 mb-8">
    <div className="flex gap-6 justify-center items-center text-center ">
      <h3>© طراحی و توسعه توسط تیم پلاریس</h3>
      
    </div>
  </div>

</div>

    </>
  );
}
















// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
//     "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
//     "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
//   ],
//   theme: {
//     extend: {
//       	fontFamily: {
//   			vazir: [
//   				'Vazirmatn',
//   				'sans-serif'
//   			]
//   		},
//       colors: {
//         background: "#010A10",
//         foreground: "#06131B",
        
//         "t1" : "#139BFD",
//         "t2" : "#FFFFFF",
//         "t3" : "#BEBEBE",
//         "t4" : "#12E2EC",
        
//       },
//     },
//   },
//   plugins: [],
// };
