

function MainPage(){
    const daysOfTheWeek = [
        {
            day: "SUN", 
            date: "17",
        },
        {
            day: "MON", 
            date: "18",
        },
        {
            day: "TUE", 
            date: "19",
        },
        {
            day: "WED", 
            date: "20",
        },
        {
            day: "THU", 
            date: "21",
        },
        {
            day: "FRI", 
            date: "22",
        },
        {
            day: "SAT", 
            date: "23",
        },
    ];

    return(
        <>
            <div className="flex flex-col h-screen w-screen bg-gray-100">
                {/* Header */}
                <header className="flex justify-between items-center px-6 py-2.5 text-gray-800">
                    {/* First Section of Header */}
                    <section className="flex gap-14">
                        <div className="flex items-center gap-5">
                            <i className='bx bx-menu text-3xl'></i>
                            <i className='bx bx-calendar-alt text-3xl' ></i>
                            <h1 className="text-2xl tracking-wide">Calendar</h1>
                        </div>

                        <div className="flex items-center gap-6"> 
                            <button className="border py-2 px-6 font-medium rounded-full">Today</button>

                            <div className="flex items-center gap-1 text-2xl">
                                <i className='bx bx-chevron-left'></i>
                                <i className='bx bx-chevron-right'></i>
                            </div>

                            <div className="flex items-center gap-2.5">
                                <h1 className="text-xl tracking-wide">May 2026</h1>
                                <i className='bx bxs-down-arrow text-[8px]' ></i>
                            </div>

                        </div>

                    </section>

                    {/* Second Section of Header */}
                    <section className="flex items-center gap-6">
                        <i className='bx bx-search text-2xl' ></i>
                        <i className='bx bx-help-circle text-2xl' ></i>
                        <i className='bx bx-cog text-2xl' ></i>

                        <button className="border flex items-center px-6 py-2 gap-3 rounded-full">
                            <p>Week</p>
                            <i className='bx bxs-down-arrow text-[10px]' ></i>
                        </button>

                        <div className="">
                            <i className='bx bx-calendar border px-4 py-2 text-2xl bg-blue-200 rounded-l-full' ></i>
                            <i className='bx bx-check-circle border-t border-r border-b px-4 py-2 text-2xl rounded-r-full' ></i>
                        </div>

                        <i className='bx bxs-grid text-2xl' ></i>

                        <i className='bx bxs-user-circle text-4xl' ></i>
                    </section>
                </header>

                {/* Calendar Body */}
                <div className="flex-1 flex">
                    <section className="mb-4 bg-white rounded-3xl">
                        {/* Days of the week header */}
                        <div className="flex items-center">
                            <button className="border border-gray-200 m-3 rounded-2xl shadow-md">
                                <i className='bx bx-plus text-3xl p-3.5'></i>
                            </button>

                            <div className="grid grid-cols-7 text-gray-800">
                                {daysOfTheWeek.map((day, index) => {
                                    return <div key={index} className={`border flex flex-col items-center gap-2.5 px-[117px] pt-3 pb-4`}>
                                                <p className="text-xs">{day.day}</p>
                                                <p className="text-2xl tracking-wide">{day.date}</p>
                                            </div>
                                })}

                            </div>
                        </div>

                        <div className="border flex">
                            <button className="border border-gray-200 m-3 rounded-2xl shadow-md">
                                <i className='bx bx-plus text-3xl p-3.5'></i>
                            </button>

                            <div className="border grid grid-cols-7 grid-rows-24">
                                {Array.from({ length: 24}).map((_, index) => {
                                    return <div className="border flex-1"></div>
                                })}

                            </div>


                        </div>

                    </section>

                    {/* Side Bar */}
                    <div className="flex flex-col gap-12 p-6 text-2xl">
                        <i className='bx bx-bulb' ></i>
                        <i className='bx bx-check-circle' ></i>
                        <i className='bx bxs-user' ></i>
                        <i className='bx bxs-map' ></i>
                        <i className='bx bx-plus' ></i>
                    </div>

                </div>

            </div>
        
        </>
    );
};

export default MainPage;