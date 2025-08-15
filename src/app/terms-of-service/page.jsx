import React from 'react';
import { Card } from 'antd';

const TermsOfService = () => {
  return (
    <div className='relative w-full h-full '>
      <div className='fixed top-0 w-full h-[30vh] bg-[#1e1e1e] border-b-8 border-green-600' />
      <div className="bg-white min-h-screen w-full flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <Card className="w-full max-w-5xl shadow-lg">
          <div className="text-left p-4 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              Terms of Service
            </h1>
            <p className="text-sm text-gray-500 mb-10">
              Last Updated: August 15, 2025
            </p>

            <div className="text-gray-700 text-left leading-relaxed space-y-6">
              <p>
                Welcome to VitePe! These Terms of Service ("Terms") govern your use of the VitePe website, services, and platform (collectively, the "Service") operated by VitePe Inc., a Canadian corporation. Please read these Terms carefully before using our Service.
              </p>

              <p>
                By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.
              </p>

              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 pt-6 pb-2">
                1. Description of Service
              </h2>
              <p>
                VitePe is a Software-as-a-Service (SaaS) platform designed for Food and Beverage (F&B) businesses ("Business Owners", "you"). The Service allows Business Owners to list their business on the VitePe platform and provides a suite of tools to create and manage promotional offers, reward loyal customers, and access business performance analytics.
              </p>

              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 pt-6 pb-2">
                2. Account Registration
              </h2>
              <p>
                To use the Service, you must register for an account. You agree to provide accurate, current, and complete information during the registration process. You are responsible for safeguarding your password and for all activities that occur under your account. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
              </p>

              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 pt-6 pb-2">
                3. Business Owner Responsibilities
              </h2>
              <p>
                As a Business Owner, you are solely responsible for:
              </p>
              <ul className="list-disc list-inside mx-auto inline-block text-left">
                <li>The accuracy and legality of all content, including business information, offers, and reward details, that you post on the Service.</li>
                <li>Honouring all offers and rewards you create and promote through the VitePe platform according to their stated terms.</li>
                <li>Complying with all applicable local, provincial, and federal Canadian laws and regulations, including but not limited to consumer protection, advertising, and privacy laws.</li>
                <li>The quality and safety of the products and services you provide to your customers.</li>
              </ul>
              <p>
                VitePe is a platform provider and is not a party to any transaction between you and your customers.
              </p>


              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 pt-6 pb-2">
                4. Use of Analytics Tools
              </h2>
              <p>
                The Service includes analytics tools to help you understand your business performance. While we strive for accuracy, this data is provided "as is" for informational purposes only. VitePe makes no guarantees regarding the accuracy, completeness, or reliability of the analytics data and is not liable for any business decisions made based on this information.
              </p>

              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 pt-6 pb-2">
                5. Intellectual Property
              </h2>
              <p>
                The Service and its original content, features, and functionality are and will remain the exclusive property of VitePe Inc. and its licensors. By posting content on the platform, you grant VitePe a worldwide, non-exclusive, royalty-free license to use, reproduce, and display that content in connection with providing the Service.
              </p>

              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 pt-6 pb-2">
                6. Termination
              </h2>
              <p>
                We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the Service will immediately cease.
              </p>

              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 pt-6 pb-2">
                7. Limitation of Liability
              </h2>
              <p>
                In no event shall VitePe Inc., nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.
              </p>

              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 pt-6 pb-2">
                8. Governing Law
              </h2>
              <p>
                These Terms shall be governed and construed in accordance with the laws of the Province of Ontario and the federal laws of Canada applicable therein, without regard to its conflict of law provisions.
              </p>

              <h2 className="text-xl md:text-2xl font-semibold text-gray-800 pt-6 pb-2">
                9. Contact Us
              </h2>
              <p>
                If you have any questions about these Terms, please contact us at <a className='text-green-600 underline' href="mailto:suppport@vitepe.com">suppport@vitepe.com</a>.
              </p>


            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TermsOfService;