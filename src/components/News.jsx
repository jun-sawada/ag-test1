import React from 'react';

const newsItems = [
    {
        id: 1,
        date: '2023.12.01',
        category: 'お知らせ',
        title: '年末年始の営業について'
    },
    {
        id: 2,
        date: '2023.11.15',
        category: 'プレスリリース',
        title: '新サービス「AI開発支援」をリリースしました'
    },
    {
        id: 3,
        date: '2023.10.20',
        category: 'メディア',
        title: '業界誌に当社の取り組みが掲載されました'
    },
    {
        id: 4,
        date: '2023.09.30',
        category: 'お知らせ',
        title: 'オフィス移転のお知らせ'
    }
];

const News = () => {
    return (
        <section id="news" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        NEWS
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
                </div>

                <div className="max-w-4xl mx-auto">
                    {newsItems.map((item) => (
                        <div
                            key={item.id}
                            className="border-b border-gray-200 py-6 hover:bg-gray-50 transition-colors cursor-pointer"
                        >
                            <div className="flex flex-col md:flex-row md:items-center gap-4">
                                <div className="flex items-center gap-4">
                                    <span className="text-gray-600 font-medium">{item.date}</span>
                                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                                        {item.category}
                                    </span>
                                </div>
                                <h3 className="text-lg text-gray-900 hover:text-blue-600 transition-colors">
                                    {item.title}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a
                        href="#all-news"
                        className="inline-block px-8 py-3 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition-colors"
                    >
                        すべてのニュースを見る
                    </a>
                </div>
            </div>
        </section>
    );
};

export default News;
