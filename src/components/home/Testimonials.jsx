import { Quote } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { SectionHeading } from '../common/SectionHeading.jsx'
import { testimonials } from '../../utils/constants.js'

export const Testimonials = () => {
  return (
    <section id="testimonials" className="container-gutter mt-24">
      <div className="rounded-[32px] border border-slate-200 bg-slate-50/80 dark:border-white/5 dark:bg-slate-950/80 p-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <SectionHeading
            eyebrow="Testimonials"
            title="Leaders trust ColMac Tech to keep them online."
            copy="From ISPs modernizing their core to fintechs rolling out SD-WAN, our partners measure results in uptime, speed, and saved hours."
          />
          <Quote className="h-16 w-16 text-brand" aria-hidden />
        </div>

        <Swiper
          className="mt-10"
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          autoplay={{ delay: 6000 }}
          pagination={{ clickable: true }}
          breakpoints={{
            1024: { slidesPerView: 2 },
          }}
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.name}>
              <div className="h-full rounded-3xl border border-slate-200 bg-slate-50/80 dark:border-white/5 dark:bg-slate-950/70 p-8">
                <p className="text-lg leading-relaxed text-slate-700 dark:text-gray-100">“{testimonial.quote}”</p>
                <div className="mt-6">
                  <p className="text-base font-semibold text-slate-900 dark:text-white">{testimonial.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}


