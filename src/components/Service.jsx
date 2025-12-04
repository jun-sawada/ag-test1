import React from 'react';

const services = [
    {
        id: 1,
        title: 'WEB',
        description: 'Webサイト制作・運用',
        gradient: 'from-blue-500 to-blue-700',
        icon: '💻'
    },
    {
        id: 2,
        title: 'SYSTEM',
        description: 'システム開発',
        gradient: 'from-green-500 to-green-700',
        icon: '⚙️'
    },
    {
        id: 3,
        title: 'DESIGN',
        description: 'グラフィックデザイン',
        gradient: 'from-pink-500 to-pink-700',
        icon: '🎨'
    },
    {
        id: 4,
        title: 'MOVIE',
        description: '動画制作',
        gradient: 'from-purple-500 to-purple-700',
        icon: '🎬'
    },
    {
        id: 5,
        title: '3D',
        description: '3Dモデリング',
        gradient: 'from-orange-500 to-orange-700',
        icon: '🧊'
    },
    {
        id: 6,
        title: 'AI',
        description: 'AI開発',
        gradient: 'from-indigo-500 to-indigo-700',
        icon: '🤖'
    },
    {
        id: 7,
        title: 'IT人材教育',
        description: '人材育成支援',
        gradient: 'from-teal-500 to-teal-700',
        icon: '📚'
    }
];

const Service = () => {
    return (
        <section id="service" className="py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        SERVICE
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service) => (
                        <div
                            key={service.id}
                            className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-90 group-hover:opacity-100 transition-opacity`}></div>
                            <div className="relative p-8 h-64 flex flex-col justify-center items-center text-white">
                                <div className="text-6xl mb-4">{service.icon}</div>
                                <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                                <p className="text-sm opacity-90">{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Service;
