import { Injectable } from '@angular/core';

export interface Client {
  id: string;
  name: string;
  logoPath: string;
  altText: string;
  projectsCompleted: number;
  projectType: string;
  description: string;
}

const LOGO_PATHS = [
  '/assets/clients/Clients/1ae78e8e-2409-47f1-865d-cbc663731b57.webp',
  '/assets/clients/Clients/1f72a746-5b24-4ab6-8d39-b44a0eb8ebfe.webp',
  '/assets/clients/Clients/2077c081-fe0f-4d1d-bfdf-1b27bd7f63a7.webp',
  '/assets/clients/Clients/2c891000-459e-43fa-bc84-6dee297d390c.webp',
  '/assets/clients/Clients/3c338e64-eb3b-42e6-b505-758d043296be.webp',
  '/assets/clients/Clients/5c32b76e-898f-4e05-9006-a4e0efc001ab.webp',
  '/assets/clients/Clients/6a66097f-0741-4514-b1be-9de4864d0692.webp',
  '/assets/clients/Clients/745d4c06-aa6b-40bc-8eea-31681d2595a9.webp',
  '/assets/clients/Clients/83c9f43f-229f-406b-9e2b-ed0466dd43d1.webp',
  '/assets/clients/Clients/850adcde-c9d9-467c-9efb-61a8be6d036e.webp',
  '/assets/clients/Clients/8bda4b5c-f392-4606-9949-5afb46af3ae9.webp',
  '/assets/clients/Clients/8d8009d4-a30a-45a1-98a5-d67525223e69.webp',
  '/assets/clients/Clients/a0699c32-33e1-4583-92ab-b8252e2431f5.webp',
  '/assets/clients/Clients/a6d77397-a76d-478a-a59b-0a45367100eb.webp',
  '/assets/clients/Clients/afe21d20-168a-4b58-ba8d-18e65cc0165d.webp',
  '/assets/clients/Clients/b2626087-da84-4de1-bb9e-4603b57bddf0.webp',
  '/assets/clients/Clients/d2bc10ff-5d94-41d8-adc1-4a9fe2c030fa.webp',
  '/assets/clients/Clients/e4d2a80a-0a4f-4559-a8dd-d9d63a93e8dc.webp',
  '/assets/clients/Clients/f1323520-9a25-4f83-b28c-5d990bc75f86.webp',
  '/assets/clients/Clients/f5e6c519-ad4d-4495-92dd-e060440d28f8.webp',
  '/assets/clients/Clients/05240f0c-8bd4-4822-81e5-3c441a8adaa9.webp',
  '/assets/clients/Clients/10112f96-e501-4b72-a53f-b9b5fb358c8f.webp',
  '/assets/clients/Clients/11469d22-c4ba-4d49-b3f2-b05799fafe2b.webp',
  '/assets/clients/Clients/19f555ab-6c8b-46ed-9fed-51e981eaf1f0.webp',
  '/assets/clients/Clients/1cc7a712-e650-46af-8956-03e37539845c.webp',
  '/assets/clients/Clients/3abed1f9-11ff-4ebf-a190-91166407c29d.webp',
  '/assets/clients/Clients/3dc5f341-a574-4dc1-bbd0-68a23991044e.webp',
  '/assets/clients/Clients/3ec602d5-576a-412d-b5ad-0f9a5c35a86e.webp',
  '/assets/clients/Clients/3f27367c-f8b3-4b1c-b954-fb8d520f2564.webp',
  '/assets/clients/Clients/3fde051a-342b-4974-8ef7-57bf28eb6b74.webp',
  '/assets/clients/Clients/406d5d68-b4e2-4e2c-812b-aee3e370bfd4.webp',
  '/assets/clients/Clients/717241bc-6e18-4e8e-b579-334393d97e69.webp',
  '/assets/clients/Clients/79597e9c-3832-446d-8497-d3e80d5d6d64.webp',
  '/assets/clients/Clients/86e0ecc7-869c-4244-839f-98cd19463530.webp',
  '/assets/clients/Clients/87b9b08b-49ae-4113-beeb-09356d7bb4c9.webp',
  '/assets/clients/Clients/8c71d438-d1d0-46e6-97e6-7bdfa5507c70.webp',
  '/assets/clients/Clients/94a42957-bcb6-4bc9-91dd-ea065f93d091.webp',
  '/assets/clients/Clients/9525cb01-0045-47c9-85bd-cc03fb9f1714.webp',
  '/assets/clients/Clients/965edf59-ca22-4036-ad24-e4137a83e890.webp',
  '/assets/clients/Clients/99f0ab60-f410-4109-9e92-c6c6696c1982.webp',
  '/assets/clients/Clients/9aeadee6-5273-401c-852c-3716e966985e.webp',
  '/assets/clients/Clients/9c35aab6-ddda-4bb6-a262-8d05dd8708fe.webp',
  '/assets/clients/Clients/a0c54ec6-0a2d-4db7-befa-4cac7f610d07.webp',
  '/assets/clients/Clients/b92d2f36-423b-487a-bdd4-26cac762cc49.webp',
  '/assets/clients/Clients/c230b2ab-bc82-4ef0-bf2b-0a816991fe81.webp',
  '/assets/clients/Clients/c8659b12-1ed5-4605-bf73-9c12c7d4fe82.webp',
  '/assets/clients/Clients/cf164ba0-a805-4577-928d-d39a315da090.webp',
  '/assets/clients/Clients/da7a5cbb-30f1-4fdc-b18d-f57316e79ec3.webp',
  '/assets/clients/Clients/dd99ff67-688b-46af-ad90-32cced28ca60.webp',
  '/assets/clients/Clients/dfd1d05b-e838-4c12-a0c6-ef5465ca0ed9.webp',
  '/assets/clients/Clients/e1208504-8436-42e1-a6c4-285641a5621b.webp',
  '/assets/clients/Clients/e2f965b3-4721-44bd-904b-07d5879b5d1a.webp',
  '/assets/clients/Clients/ea965e39-2460-4224-9b1c-7b0c944b6368.webp',
  '/assets/clients/Clients/f1ba4446-b8b7-41ee-abfd-1f17155ee840.webp',
  '/assets/clients/Clients/f246d914-aac2-412f-a79e-34677274b5c0.webp',
  '/assets/clients/Clients/f56c0cc2-a2ad-4c2a-be79-f43e51043b10.webp'
];

const CLIENT_NAMES = [
  'Petrochemical Industries', 'Singapore Manufacturing', 'Chemical Solutions Ltd',
  'Tech Data Centers', 'Pharmaceutical Corp', 'Semiconductor Industries',
  'Logistics Warehouse', 'Waste Management Co', 'Construction Group',
  'Energy Solutions', 'Marine Engineering', 'Food Processing Ltd',
  'Automotive Manufacturing', 'Aerospace Industries', 'Textile Manufacturing',
  'Steel Industries', 'Electronics Corp', 'Renewable Energy', 'Mining Operations',
  'Healthcare Facilities', 'Industrial Solutions', 'Process Engineering',
  'Refinery Partners', 'Clean Tech Ltd', 'Precision Manufacturing',
  'Global Logistics', 'Infrastructure Corp', 'Power Generation Co',
  'Chemical Processing', 'Data Center Partners', 'Advanced Materials',
  'Marine & Offshore', 'Environmental Solutions', 'Factory Systems',
  'Tech Manufacturing', 'Oil & Gas Partners', 'Pharma Solutions',
  'Semiconductor Partners', 'Heavy Industry Co', 'Construction Partners',
  'Energy Partners', 'Warehouse Solutions', 'Food & Beverage Corp',
  'Automotive Partners', 'Aviation Services', 'Textile Partners',
  'Steel & Metals', 'Electronics Manufacturing', 'Solar Energy Co',
  'Mining & Minerals', 'Hospital Systems', 'Lab Facilities',
  'Biotech Corp', 'Research Institute'
];

@Injectable({
  providedIn: 'root'
})
export class ClientsService {
  private readonly clients: Client[] = LOGO_PATHS.map((logoPath, i) => ({
    id: String(i + 1),
    name: CLIENT_NAMES[i] ?? `Client ${i + 1}`,
    logoPath,
    altText: `${CLIENT_NAMES[i] ?? 'Client'} Logo`,
    projectsCompleted: 5 + (i % 20),
    projectType: 'Scaffolding Services',
    description: 'Trusted partner for access solutions'
  }));

  getClients(): Client[] {
    return [...this.clients];
  }

  getClientCount(): number {
    return this.clients.length;
  }
}
