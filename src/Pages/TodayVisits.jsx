import React, { useEffect, useState } from 'react';
import { getTodayRequests } from '../api/issueRequestsService';
import Papa from 'papaparse';

const TodayVisits = () => {
  const [visits, setVisits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVisits = async () => {
      try {
        const data = await getTodayRequests();
        setVisits(data);
      } catch (error) {
        console.error('Error fetching today\'s visits:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVisits();
  }, []);

  const exportToExcel = () => {
    if (visits.length === 0) {
      alert('لا توجد بيانات للتصدير');
      return;
    }


    // Prepare the data for export with RTL formatting
    const exportData = visits.map((visit, index) => ({
      '#': index + 1,
      'مقدم الطلب': visit.requestOwner || '',
      'اسم الزائر': visit.requestVisitor || '',
      'رقم الجوال': visit.phoneNumber || '',
      'تاريخ الزيارة': visit.visitDate ? new Date(visit.visitDate).toLocaleString('ar-EG') : '',
      'المكتب': visit.office?.name || '-',
      'الإدارة': visit.department?.name || '-'
    }));

    // Create CSV with RTL BOM and formatting
    const csv = Papa.unparse(exportData);
    
    // Add RTL BOM and formatting
    const rtlBOM = '\uFEFF'; // UTF-8 BOM
    const rtlPrefix = '\u200F'; // Right-to-Left Mark
    const rtlSuffix = '\u200E'; // Left-to-Right Mark
    
    // Format the CSV with RTL markers
    const rtlCSV = rtlBOM + rtlPrefix + csv + rtlSuffix;

    // Create and download the file
    const blob = new Blob([rtlCSV], { 
      type: 'text/csv;charset=utf-8;' 
    });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `زيارات_اليوم_${new Date().toLocaleDateString('ar-EG')}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#025938]">
            زيارات اليوم
          </h2>
          
          {!loading && visits.length > 0 && (
            <button
              onClick={exportToExcel}
              className="bg-[#025938] hover:bg-[#176623] text-white px-6 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              تصدير إلى Excel
            </button>
          )}
        </div>

        {loading ? (
          <p className="text-center text-gray-600">جارٍ تحميل البيانات...</p>
        ) : visits.length === 0 ? (
          <p className="text-center text-gray-600">لا توجد زيارات اليوم.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border text-sm text-right">
              <thead className="bg-[#025938] text-white">
                <tr>
                  <th className="p-2 border">#</th>
                  <th className="p-2 border">مقدم/مقدمة الطلب</th>
                  <th className="p-2 border">اسم الزائر</th>
                  <th className="p-2 border">رقم الجوال</th>
                  <th className="p-2 border">تاريخ الزيارة</th>
                  <th className="p-2 border">المكتب</th>
                  <th className="p-2 border">الإدارة</th>
                </tr>
              </thead>
              <tbody>
                {visits.map((visit, index) => (
                  <tr key={visit.id} className="hover:bg-gray-50">
                    <td className="p-2 border">{index + 1}</td>
                    <td className="p-2 border">{visit.requestOwner}</td>
                    <td className="p-2 border">{visit.requestVisitor}</td>
                    <td className="p-2 border">{visit.phoneNumber}</td>
                    <td className="p-2 border">
                      {new Date(visit.visitDate).toLocaleString('ar-EG')}
                    </td>
                    <td className="p-2 border">{visit.office?.name || '-'}</td>
                    <td className="p-2 border">{visit.department?.name || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodayVisits;
