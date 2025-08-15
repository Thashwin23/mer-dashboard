// components/RoiCalculator.js
'use client';

import React, { useState, useEffect } from 'react';
import { InputNumber, Tag, Typography } from 'antd';
import { AimOutlined } from '@ant-design/icons';

const { Text } = Typography;

const RoiCalculator = ({ rev, spend }) => {
    // State for all editable financial values
    const [totalRevenue, setTotalRevenue] = useState(rev || 12000);
    const [marketingSpend, setMarketingSpend] = useState(spend || 2000);
    const [retentionSpend, setRetentionSpend] = useState(1200);
    const [subscriptionFee, setSubscriptionFee] = useState(0);

    // State for the calculated ROI
    const [roi, setRoi] = useState(0);

    // Effect hook to recalculate ROI whenever an input value changes
    useEffect(() => {
        const totalInvestment = marketingSpend + retentionSpend + subscriptionFee;

        // Avoid division by zero if all investment costs are 0
        if (totalInvestment === 0) {
            setRoi(0);
            return;
        }

        const netProfit = totalRevenue - totalInvestment;
        const calculatedRoi = (netProfit / totalInvestment) * 100;

        setRoi(calculatedRoi);

    }, [totalRevenue, marketingSpend, retentionSpend, subscriptionFee]);

    // --- InputNumber Formatters ---
    const currencyFormatter = (value) => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    const currencyParser = (value) => value.replace(/\$\s?|(,*)/g, '');

    return (
        <div className="max-w-md mx-auto rounded-xl bg-white p-6 shadow-sm">
            {/* --- Header --- */}
            <div className='flex flex-col mb-5 gap-1'>
                <div className="flex items-center gap-2.5 mb-5">
                    <AimOutlined className="text-2xl text-[#2d3748]" />
                    <h1 className="text-xl font-bold text-[#2d3748]">
                        ROI Analysis
                    </h1>
                </div>
                <div className='mb-3 flex items-center gap-2'><div className='h-1 w-1 bg-purple-600 rounded-full animate-pulse' /> <span className='text-xs text-gray-500'>Edit metrics below to get accurate results.</span></div>
            </div>

            {/* --- Data Rows --- */}
            <div className="space-y-2.5">
                <div className="flex justify-between items-center">
                    <Text className="text-[#718096]">Total Revenue</Text>
                    <InputNumber
                        variant="filled"
                        className="font-semibold text-[#2d3748] text-right"
                        value={totalRevenue}
                        formatter={currencyFormatter}
                        parser={currencyParser}
                        onChange={(value) => setTotalRevenue(value || 0)}
                        step={100}
                    />
                </div>
                <div className="flex justify-between items-center">
                    <Text className="text-[#718096]">Marketing Spend</Text>
                    <InputNumber
                        variant="filled"
                        className="font-semibold text-[#2d3748] text-right"
                        value={marketingSpend}
                        formatter={currencyFormatter}
                        parser={currencyParser}
                        onChange={(value) => setMarketingSpend(value || 0)}
                        step={50}
                    />
                </div>
                <div className="flex justify-between items-center w-full">
                    <Text className="text-[#718096]">Other Expenses</Text>
                    <InputNumber
                        variant="filled"
                        className="font-semibold text-[#2d3748] text-right"
                        value={retentionSpend}
                        formatter={currencyFormatter}
                        parser={currencyParser}
                        onChange={(value) => setRetentionSpend(value || 0)}
                        step={50}
                    />
                </div>
                <div className="flex justify-between w-full  items-center">
                    <Text className="text-[#718096]">Subscription Fee <Tag className='text-xs' color='green'>Free</Tag></Text>
                    <InputNumber
                        variant="filled"

                        className="disabled:text-gray-700 font-semibold flex justify-end  text-[#2d3748] text-right w-28"
                        value={0}

                        formatter={(value) => `${currencyFormatter(value)}/month`}
                        parser={(value) => currencyParser(value?.replace('/month', '') || '')}
                        //onChange={(value) => setSubscriptionFee(value || 0)}
                        step={10}
                    />
                </div>
            </div>

            <hr className="my-4 border-t border-gray-200" />

            {/* --- ROI Result --- */}
            <div className="flex justify-between items-center">
                <Text className="font-bold text-[#2d3748]">ROI on Subscription</Text>
                <Text
                    className={`font-bold text-lg ${roi < 50 ? 'text-red-500' : 'text-green-600'
                        }`}
                >
                    {roi.toFixed(1)}%
                </Text>
            </div>

            {/* --- Footer Note --- */}
            <div className="mt-5">
                <p className="text-xs text-[#a0aec0]">
                    This ROI calculation shows the return on your investments relative to your total business costs and revenue.
                </p>
            </div>
        </div>
    );
};

export default RoiCalculator;