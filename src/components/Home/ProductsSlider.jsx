import React from 'react'
import {
  PrevButton,
  NextButton,
  usePrevNextButtons
} from './Button'
import useEmblaCarousel from 'embla-carousel-react'

// Slide data
const slidesData = [
  { id: 1, title: "HYBRID SOLAR DESALINATION SYSTEM", description: "Description 1" },
  { id: 2, title: "HANDICAP VEHICLE", description: "Description 2" },
  { id: 3, title: "INTELLIGENT HEAD PROTECTING SAFETY HELMET", description: "Description 3" },
  { id: 4, title: "ACTIVE VACUUM SUSPENSION SYSTEM", description: "Description 4" },
  { id: 5, title: "KARTHAVYA (Data acquisition system)", description: "Description 5" },
  { id: 6, title: "HAND-HELD BRAILLE DEVICE", description: "Description 6" }
]

const EmblaCarousel = ({ slides, options }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel(options)

  const {
    prevBtnDisabled,
    nextBtnDisabled,
    onPrevButtonClick,
    onNextButtonClick
  } = usePrevNextButtons(emblaApi)

  return (
    <section className="sm:mx-10 mx-3 xl:max-w-7xl xl:mx-auto">
      <div className="">
        {/* Navigation buttons */}
        <div className="w-full flex justify-end pr-5 sm:mt-0 mt-4 mb-3 gap-4">
          <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
          <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>

        {/* Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex touch-pan-y touch-pinch-zoom">
            {slidesData.map((slide) => (
              <div
                key={slide.id}
                className="transform-gpu group md:flex-[0_0_80%] flex-[0_0_100%] xl:flex-[0_0_50%] min-w-0 pr-4"
              >
                <div className="relative overflow-hidden rounded-lg h-70 sm:h-100 lg:h-100 flex items-center justify-center select-none">

                  {/* Title Overlay */}
                  <div className="z-10 text-shadow-md text-shadow-cyan-700 text-3xl text-white font-extrabold text-center px-4">
                    {slide.title}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default EmblaCarousel
