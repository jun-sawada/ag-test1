import React from 'react';

const Contact = () => {
    return (
        <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Contact Block */}
                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg p-12 text-white hover:shadow-2xl transition-shadow cursor-pointer">
                        <h3 className="text-3xl font-bold mb-4">CONTACT</h3>
                        <p className="text-lg mb-6">
                            お問い合わせはこちらから
                        </p>
                        <div className="flex items-center text-2xl">
                            <span>→</span>
                        </div>
                    </div>

                    {/* Partners Block */}
                    <div className="bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg p-12 text-white hover:shadow-2xl transition-shadow cursor-pointer">
                        <h3 className="text-3xl font-bold mb-4">PARTNERS</h3>
                        <p className="text-lg mb-6">
                            パートナー企業募集
                        </p>
                        <div className="flex items-center text-2xl">
                            <span>→</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
