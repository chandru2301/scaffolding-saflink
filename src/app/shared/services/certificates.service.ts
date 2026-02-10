import { Injectable, signal } from '@angular/core';

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: 'SLG' | 'SLK' | 'SLS';
  categoryName: string;
  filePath: string;
  fileName: string;
  type: string;
}

export type CertificateCategory = 'SLG' | 'SLK' | 'SLS' | 'all';

@Injectable({
  providedIn: 'root'
})
export class CertificatesService {
  private readonly certificates: Certificate[] = [
    {
      id: '1',
      title: 'Approved Scaffold Contractor (ASC)',
      issuer: 'Saflink Group PTE. LTD.',
      issueDate: '2024-01-15',
      category: 'SLG',
      categoryName: 'Saflink Group PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLG_Approved Scaffold Contractor (ASC)_084 010 01212.pdf',
      fileName: 'SLG_Approved Scaffold Contractor (ASC)_084 010 01212.pdf',
      type: 'ASC'
    },
    {
      id: '2',
      title: 'BizSAFE Star',
      issuer: 'Saflink Group PTE. LTD.',
      issueDate: '2024-02-20',
      category: 'SLG',
      categoryName: 'Saflink Group PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLG_BizSAFE Star.pdf',
      fileName: 'SLG_BizSAFE Star.pdf',
      type: 'BizSAFE'
    },
    {
      id: '3',
      title: 'ISO 45001:2018',
      issuer: 'Saflink Group PTE. LTD.',
      issueDate: '2024-03-10',
      category: 'SLG',
      categoryName: 'Saflink Group PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLG_ISO 45001-2018.pdf',
      fileName: 'SLG_ISO 45001-2018.pdf',
      type: 'ISO'
    },
    {
      id: '4',
      title: 'ISO 9001:2015',
      issuer: 'Saflink Group PTE. LTD.',
      issueDate: '2024-01-05',
      category: 'SLG',
      categoryName: 'Saflink Group PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLG_ISO 9001-2015.pdf',
      fileName: 'SLG_ISO 9001-2015.pdf',
      type: 'ISO'
    },
    {
      id: '5',
      title: 'Approved Scaffold Contractor (ASC)',
      issuer: 'Saflink Engineering PTE. LTD.',
      issueDate: '2024-01-20',
      category: 'SLK',
      categoryName: 'Saflink Engineering PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLK_Approved Scaffold Contractor (ASC)_084 010 00801.pdf',
      fileName: 'SLK_Approved Scaffold Contractor (ASC)_084 010 00801.pdf',
      type: 'ASC'
    },
    {
      id: '6',
      title: 'BizSAFE Star',
      issuer: 'Saflink Engineering PTE. LTD.',
      issueDate: '2024-02-25',
      category: 'SLK',
      categoryName: 'Saflink Engineering PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLK_bizSAFE Star.pdf',
      fileName: 'SLK_bizSAFE Star.pdf',
      type: 'BizSAFE'
    },
    {
      id: '7',
      title: 'ISO 45001:2018',
      issuer: 'Saflink Engineering PTE. LTD.',
      issueDate: '2024-03-15',
      category: 'SLK',
      categoryName: 'Saflink Engineering PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLK_ISO 45001-2018.pdf',
      fileName: 'SLK_ISO 45001-2018.pdf',
      type: 'ISO'
    },
    {
      id: '8',
      title: 'ISO 9001:2015',
      issuer: 'Saflink Engineering PTE. LTD.',
      issueDate: '2024-01-10',
      category: 'SLK',
      categoryName: 'Saflink Engineering PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLK_ISO 9001-2015.pdf',
      fileName: 'SLK_ISO 9001-2015.pdf',
      type: 'ISO'
    },
    {
      id: '9',
      title: 'ISO 45001:2018',
      issuer: 'Saflink Services PTE. LTD.',
      issueDate: '2024-03-20',
      category: 'SLS',
      categoryName: 'Saflink Services PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLS_45001-2018.pdf',
      fileName: 'SLS_45001-2018.pdf',
      type: 'ISO'
    },
    {
      id: '10',
      title: 'BizSAFE Star',
      issuer: 'Saflink Services PTE. LTD.',
      issueDate: '2024-04-01',
      category: 'SLS',
      categoryName: 'Saflink Services PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLS_BizSAFE Star_E41887_04012026.pdf',
      fileName: 'SLS_BizSAFE Star_E41887_04012026.pdf',
      type: 'BizSAFE'
    },
    {
      id: '11',
      title: 'ISO 9001:2015',
      issuer: 'Saflink Services PTE. LTD.',
      issueDate: '2024-01-15',
      category: 'SLS',
      categoryName: 'Saflink Services PTE. LTD.',
      filePath: '/assets/certificates/certificate-category/Certificates/SLS_ISO9001 2015-SG92779A.pdf',
      fileName: 'SLS_ISO9001 2015-SG92779A.pdf',
      type: 'ISO'
    }
  ];

  getCertificates(category: CertificateCategory = 'all'): Certificate[] {
    if (category === 'all') {
      return [...this.certificates];
    }
    return this.certificates.filter(cert => cert.category === category);
  }

  getCertificateById(id: string): Certificate | undefined {
    return this.certificates.find(cert => cert.id === id);
  }

  getCategories(): Array<{ key: CertificateCategory; label: string; count: number }> {
    return [
      {
        key: 'all',
        label: 'All Certificates',
        count: this.certificates.length
      },
      {
        key: 'SLG',
        label: 'Saflink Group PTE. LTD.',
        count: this.certificates.filter(c => c.category === 'SLG').length
      },
      {
        key: 'SLK',
        label: 'Saflink Engineering PTE. LTD.',
        count: this.certificates.filter(c => c.category === 'SLK').length
      },
      {
        key: 'SLS',
        label: 'Saflink Services PTE. LTD.',
        count: this.certificates.filter(c => c.category === 'SLS').length
      }
    ];
  }
}

