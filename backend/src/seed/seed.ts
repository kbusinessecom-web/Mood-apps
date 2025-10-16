// seed.ts: Script pour insérer des données de test (utilisateurs, humeurs, compléments)
import 'reflect-metadata';
import { AppDataSource } from '../data-source';
import { User } from '../entities/user.entity';
import { MoodEntry } from '../entities/mood-entry.entity';
import { Supplement } from '../entities/supplement.entity';
import { addDays, subMonths } from './time';

async function run() {
  await AppDataSource.initialize();
  const userRepo = AppDataSource.getRepository(User);
  const moodRepo = AppDataSource.getRepository(MoodEntry);
  const suppRepo = AppDataSource.getRepository(Supplement);

  // Users
  const usersData = [
    { email: 'camille@example.test', password: 'Password123!', name: 'Camille', dob: '1996-05-12', gender: 'female' },
    { email: 'leo@example.test', password: 'Password123!', name: 'Léo', dob: '1993-03-21', gender: 'male' },
    { email: 'manon@example.test', password: 'Password123!', name: 'Manon', dob: '1992-10-02', gender: 'female' },
    { email: 'lucas@example.test', password: 'Password123!', name: 'Lucas', dob: '1990-01-15', gender: 'male' },
    { email: 'emma@example.test', password: 'Password123!', name: 'Emma', dob: '1997-07-30', gender: 'female' },
    { email: 'thomas@example.test', password: 'Password123!', name: 'Thomas', dob: '1991-09-05', gender: 'male' },
    { email: 'lea@example.test', password: 'Password123!', name: 'Léa', dob: '1998-11-11', gender: 'female' },
    { email: 'nathan@example.test', password: 'Password123!', name: 'Nathan', dob: '1995-06-18', gender: 'male' },
    { email: 'julie@example.test', password: 'Password123!', name: 'Julie', dob: '1994-02-09', gender: 'female' },
    { email: 'admin@example.test', password: 'Password123!', name: 'Admin', dob: '1990-12-12', gender: 'other' },
  ];

  const users: User[] = [];
  for (const u of usersData) {
    let user = await userRepo.findOne({ where: { email: u.email } });
    if (!user) {
      user = userRepo.create({ email: u.email, name: u.name, dob: u.dob, gender: u.gender, role: u.email.startsWith('admin') ? 'admin' : 'user', consent: { healthData: true, marketing: false } });
      await user.setPassword(u.password);
      await userRepo.save(user);
    }
    users.push(user);
  }

  // Supplements (15 items)
  const supps = [
    { name: 'Vitamine D3', ingredients: ['vitamin D3'], dosage: '1000 UI/jour', evidence_level: 'moderate', caution: null, sourceUrl: 'https://anses.fr' },
    { name: 'Magnésium', ingredients: ['magnesium'], dosage: '200-400 mg/jour', evidence_level: 'moderate', caution: null, sourceUrl: 'https://anses.fr' },
    { name: 'Oméga-3', ingredients: ['EPA', 'DHA'], dosage: '1-2 g/jour', evidence_level: 'moderate', caution: null, sourceUrl: 'https://anses.fr' },
    { name: 'Zinc', ingredients: ['zinc'], dosage: '10 mg/jour', evidence_level: 'low', caution: 'Ne pas dépasser', sourceUrl: 'https://anses.fr' },
    { name: 'Fer', ingredients: ['iron'], dosage: 'selon besoin', evidence_level: 'low', caution: 'Attention surdosage', sourceUrl: 'https://anses.fr' },
    { name: 'Vitamine B12', ingredients: ['vitamin B12'], dosage: '1 mg/semaine', evidence_level: 'high', caution: null, sourceUrl: 'https://anses.fr' },
    { name: 'Vitamine B6', ingredients: ['vitamin B6'], dosage: '1.4 mg/jour', evidence_level: 'moderate', caution: null, sourceUrl: 'https://anses.fr' },
    { name: 'Folate', ingredients: ['folate'], dosage: '400 mcg/jour', evidence_level: 'moderate', caution: null, sourceUrl: 'https://anses.fr' },
    { name: 'Probiotiques', ingredients: ['lactobacillus'], dosage: 'selon produit', evidence_level: 'low', caution: null, sourceUrl: 'https://anses.fr' },
    { name: 'Ashwagandha', ingredients: ['withania somnifera'], dosage: '300-600 mg/jour', evidence_level: 'low', caution: 'Interactions possibles', sourceUrl: 'https://anses.fr' },
    { name: 'Rhodiola', ingredients: ['rhodiola rosea'], dosage: '200-400 mg/jour', evidence_level: 'low', caution: 'Interactions possibles', sourceUrl: 'https://anses.fr' },
    { name: 'Vitamine C', ingredients: ['vitamin C'], dosage: '200 mg/jour', evidence_level: 'moderate', caution: null, sourceUrl: 'https://anses.fr' },
    { name: 'Calcium', ingredients: ['calcium'], dosage: '500 mg/jour', evidence_level: 'low', caution: 'Surveillance', sourceUrl: 'https://anses.fr' },
    { name: 'Curcumine', ingredients: ['curcumin'], dosage: '500 mg/jour', evidence_level: 'low', caution: 'Absorption variable', sourceUrl: 'https://anses.fr' },
    { name: 'Mélatonine', ingredients: ['melatonin'], dosage: '1-2 mg/soir', evidence_level: 'moderate', caution: 'Somnolence', sourceUrl: 'https://anses.fr' }
  ];
  for (const s of supps) {
    const existing = await suppRepo.findOne({ where: { name: s.name } });
    if (!existing) await suppRepo.save(suppRepo.create(s as any));
  }

  // Mood entries (30 sur ~3 mois)
  const start = subMonths(new Date(), 3);
  for (const user of users) {
    for (let i = 0; i < 30; i++) {
      const d = addDays(start, i);
      const date = d.toISOString().slice(0, 10);
      const existing = await moodRepo.findOne({ where: { user: { id: user.id }, date } });
      if (!existing) {
        const entry = moodRepo.create({ user, date, phq9_score: Math.floor(Math.random() * 10), who5_score: Math.floor(Math.random() * 100), energy: Math.floor(Math.random() * 10), stress: Math.floor(Math.random() * 10), note: null });
        await moodRepo.save(entry);
      }
    }
  }

  console.log('Seed completed');
  await AppDataSource.destroy();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
