/**
 * Database Seed Script
 * Seeds initial data: users, mood entries, supplements
 * Run with: npm run seed
 */

import { AppDataSource } from '../../config/ormconfig';
import { User, UserRole, Gender } from '../../entities/user.entity';
import { MoodEntry } from '../../entities/mood-entry.entity';
import { Supplement, EvidenceLevel } from '../../entities/supplement.entity';
import * as bcrypt from 'bcrypt';

async function seed() {
  console.log('🌱 Starting database seed...');

  // Initialize database connection
  await AppDataSource.initialize();

  const userRepository = AppDataSource.getRepository(User);
  const moodRepository = AppDataSource.getRepository(MoodEntry);
  const supplementRepository = AppDataSource.getRepository(Supplement);

  // Clear existing data (development only!)
  console.log('🗑️  Clearing existing data...');
  await moodRepository.delete({});
  await supplementRepository.delete({});
  await userRepository.delete({});

  // Seed Users
  console.log('👥 Seeding users...');
  
  const passwordHash = await bcrypt.hash('Password123!', 10);

  const users = await userRepository.save([
    {
      email: 'admin@nutrition-humeur.test',
      passwordHash,
      name: 'Admin User',
      role: UserRole.ADMIN,
      gender: Gender.PREFER_NOT_TO_SAY,
      emailVerified: true,
      consent: {
        healthDataCollection: true,
        marketingEmails: true,
        analyticsTracking: true,
        dataSharing: false,
        consentDate: new Date(),
      },
    },
    {
      email: 'camille@example.test',
      passwordHash,
      name: 'Camille Dupont',
      dob: new Date('1996-05-12'),
      gender: Gender.FEMALE,
      role: UserRole.USER,
      emailVerified: true,
      profile: {
        goals: ['improve_mood', 'better_sleep'],
        dietaryPreferences: ['vegetarian'],
        allergies: [],
        activityLevel: 'moderate',
      },
      consent: {
        healthDataCollection: true,
        marketingEmails: false,
        analyticsTracking: true,
        dataSharing: false,
        consentDate: new Date(),
      },
    },
    {
      email: 'lucas@example.test',
      passwordHash,
      name: 'Lucas Martin',
      dob: new Date('1992-08-20'),
      gender: Gender.MALE,
      role: UserRole.USER,
      emailVerified: true,
      profile: {
        goals: ['reduce_stress', 'increase_energy'],
        dietaryPreferences: [],
        allergies: ['gluten'],
        activityLevel: 'high',
      },
      consent: {
        healthDataCollection: true,
        marketingEmails: true,
        analyticsTracking: true,
        dataSharing: true,
        consentDate: new Date(),
      },
    },
    {
      email: 'marie@example.test',
      passwordHash,
      name: 'Marie Lefevre',
      dob: new Date('1998-03-15'),
      gender: Gender.FEMALE,
      role: UserRole.USER,
      emailVerified: true,
      profile: {
        goals: ['mental_clarity'],
        dietaryPreferences: ['vegan'],
        allergies: ['dairy'],
        activityLevel: 'low',
      },
      consent: {
        healthDataCollection: true,
        marketingEmails: false,
        analyticsTracking: false,
        dataSharing: false,
        consentDate: new Date(),
      },
    },
    {
      email: 'thomas@example.test',
      passwordHash,
      name: 'Thomas Bernard',
      dob: new Date('1994-11-08'),
      gender: Gender.MALE,
      role: UserRole.USER,
      emailVerified: true,
      consent: {
        healthDataCollection: true,
        marketingEmails: true,
        analyticsTracking: true,
        dataSharing: false,
        consentDate: new Date(),
      },
    },
  ]);

  console.log(`✅ Created ${users.length} users`);

  // Seed Mood Entries (30 entries over 3 months)
  console.log('😊 Seeding mood entries...');
  
  const moodEntries = [];
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - 3);

  for (let i = 0; i < 30; i++) {
    const entryDate = new Date(startDate);
    entryDate.setDate(entryDate.getDate() + i * 3);

    const userIndex = i % (users.length - 1) + 1; // Skip admin
    const user = users[userIndex];

    // Generate realistic scores with some variation
    const phq9Score = Math.floor(Math.random() * 15) + (i < 10 ? 8 : 3);
    const who5Score = Math.floor(Math.random() * 40) + 40;
    const energy = Math.floor(Math.random() * 5) + 4;
    const stress = Math.floor(Math.random() * 5) + 3;

    moodEntries.push({
      userId: user.id,
      date: entryDate,
      phq9Score,
      who5Score,
      energy,
      stress,
      phq9Answers: Array(9).fill(0).map(() => Math.floor(Math.random() * 4)),
      who5Answers: Array(5).fill(0).map(() => Math.floor(Math.random() * 6)),
      criticalAlert: phq9Score >= 20,
      note: i % 5 === 0 ? 'Journée plutôt difficile' : null,
    });
  }

  await moodRepository.save(moodEntries);
  console.log(`✅ Created ${moodEntries.length} mood entries`);

  // Seed Supplements
  console.log('💊 Seeding supplements...');

  const supplements = await supplementRepository.save([
    {
      name: 'Oméga-3 EPA/DHA 1000mg',
      description: 'Acides gras essentiels pour santé mentale et fonction cognitive',
      ingredients: [
        { name: 'EPA', amount: '500', unit: 'mg' },
        { name: 'DHA', amount: '500', unit: 'mg' },
      ],
      dosage: '1-2 capsules par jour avec repas',
      evidenceLevel: EvidenceLevel.HIGH,
      benefits: 'Études montrent réduction symptômes dépressifs légers à modérés',
      caution: 'Consulter médecin si traitement anticoagulant. Possibles troubles digestifs.',
      sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/33421054/',
      targetConditions: ['depression', 'anxiety', 'mood_support'],
    },
    {
      name: 'Vitamine D3 2000 UI',
      description: 'Vitamine essentielle pour humeur et système immunitaire',
      ingredients: [{ name: 'Cholécalciférol (D3)', amount: '2000', unit: 'UI' }],
      dosage: '1 comprimé par jour avec repas gras',
      evidenceLevel: EvidenceLevel.HIGH,
      benefits: 'Carence associée à dépression et fatigue. Supplémentation améliore humeur.',
      caution: 'Ne pas dépasser dose recommandée. Vérifier taux sanguin.',
      sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/32252338/',
      targetConditions: ['depression', 'low_energy', 'seasonal_affective'],
    },
    {
      name: 'Magnésium Bisglycinate 400mg',
      description: 'Forme hautement absorbable de magnésium pour relaxation',
      ingredients: [{ name: 'Magnésium bisglycinate', amount: '400', unit: 'mg' }],
      dosage: '1-2 comprimés le soir',
      evidenceLevel: EvidenceLevel.MODERATE,
      benefits: 'Améliore qualité sommeil, réduit stress et anxiété',
      caution: 'Possibles effets laxatifs à doses élevées',
      sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/28445426/',
      targetConditions: ['stress', 'anxiety', 'sleep', 'muscle_tension'],
    },
    {
      name: 'Complexe Vitamine B',
      description: 'Vitamines B pour énergie et fonction neurologique',
      ingredients: [
        { name: 'B1 (Thiamine)', amount: '25', unit: 'mg' },
        { name: 'B6 (Pyridoxine)', amount: '25', unit: 'mg' },
        { name: 'B12 (Méthylcobalamine)', amount: '500', unit: 'mcg' },
        { name: 'Folate', amount: '400', unit: 'mcg' },
      ],
      dosage: '1 comprimé le matin',
      evidenceLevel: EvidenceLevel.MODERATE,
      benefits: 'Support production énergie et neurotransmetteurs',
      caution: 'Peut colorer urine en jaune vif (normal)',
      targetConditions: ['low_energy', 'fatigue', 'cognitive_function'],
    },
    {
      name: 'Ashwagandha 300mg',
      description: 'Adaptogène ayurvédique pour gestion du stress',
      ingredients: [{ name: 'Extrait racine Ashwagandha', amount: '300', unit: 'mg' }],
      dosage: '300mg 2 fois par jour',
      evidenceLevel: EvidenceLevel.MODERATE,
      benefits: 'Réduit cortisol et améliore résistance au stress (études préliminaires)',
      caution: 'Éviter si grossesse/allaitement. Interactions possibles avec thyroïde.',
      sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/31517876/',
      targetConditions: ['stress', 'anxiety', 'cortisol'],
    },
    {
      name: 'L-Théanine 200mg',
      description: 'Acide aminé du thé vert pour calme et focus',
      ingredients: [{ name: 'L-Théanine', amount: '200', unit: 'mg' }],
      dosage: '200mg 1-2 fois par jour',
      evidenceLevel: EvidenceLevel.MODERATE,
      benefits: 'Favorise relaxation sans somnolence, améliore concentration',
      caution: 'Généralement bien toléré',
      targetConditions: ['stress', 'anxiety', 'focus'],
    },
    {
      name: 'Mélatonine 3mg',
      description: 'Hormone naturelle du sommeil',
      ingredients: [{ name: 'Mélatonine', amount: '3', unit: 'mg' }],
      dosage: '3mg 30min avant coucher',
      evidenceLevel: EvidenceLevel.MODERATE,
      benefits: 'Améliore endormissement (usage court terme recommandé)',
      caution: 'Ne pas utiliser long terme sans suivi. Possible somnolence matinale.',
      targetConditions: ['sleep', 'insomnia', 'jet_lag'],
    },
    {
      name: 'Zinc 15mg',
      description: 'Minéral essentiel pour immunité et humeur',
      ingredients: [{ name: 'Zinc picolinate', amount: '15', unit: 'mg' }],
      dosage: '15mg par jour avec repas',
      evidenceLevel: EvidenceLevel.MODERATE,
      benefits: 'Impliqué dans régulation neurotransmetteurs',
      caution: 'Ne pas dépasser 40mg/jour. Prendre avec nourriture.',
      targetConditions: ['immune_support', 'mood_support'],
    },
    {
      name: 'Probiotiques Multi-Souches',
      description: 'Souches probiotiques pour axe intestin-cerveau',
      ingredients: [
        { name: 'Lactobacillus rhamnosus', amount: '5', unit: 'milliards CFU' },
        { name: 'Bifidobacterium longum', amount: '5', unit: 'milliards CFU' },
      ],
      dosage: '1 capsule par jour à jeun',
      evidenceLevel: EvidenceLevel.LOW,
      benefits: 'Recherches émergentes sur lien microbiote-humeur',
      caution: 'Débuter progressivement. Conserver au frais.',
      targetConditions: ['gut_health', 'mood_support', 'digestion'],
    },
    {
      name: 'Curcuma + Poivre Noir',
      description: 'Anti-inflammatoire naturel',
      ingredients: [
        { name: 'Extrait curcuma (95% curcumine)', amount: '500', unit: 'mg' },
        { name: 'Pipérine (poivre noir)', amount: '5', unit: 'mg' },
      ],
      dosage: '500mg 1-2 fois par jour',
      evidenceLevel: EvidenceLevel.MODERATE,
      benefits: 'Propriétés anti-inflammatoires, soutien humeur (études préliminaires)',
      caution: 'Interactions possibles avec anticoagulants',
      targetConditions: ['inflammation', 'mood_support', 'joint_health'],
    },
    {
      name: 'Rhodiola Rosea 200mg',
      description: 'Adaptogène pour fatigue et résistance au stress',
      ingredients: [{ name: 'Extrait racine Rhodiola', amount: '200', unit: 'mg' }],
      dosage: '200mg le matin',
      evidenceLevel: EvidenceLevel.MODERATE,
      benefits: 'Réduit fatigue liée au stress (études préliminaires)',
      caution: 'Possible agitation si pris le soir',
      targetConditions: ['fatigue', 'stress', 'mental_performance'],
    },
    {
      name: '5-HTP 100mg',
      description: 'Précurseur de la sérotonine',
      ingredients: [{ name: '5-Hydroxytryptophane', amount: '100', unit: 'mg' }],
      dosage: '100mg 1-2 fois par jour',
      evidenceLevel: EvidenceLevel.LOW,
      benefits: 'Peut soutenir production sérotonine (preuves limitées)',
      caution: 'NE PAS combiner avec antidépresseurs. Consulter médecin.',
      targetConditions: ['mood_support', 'sleep'],
    },
    {
      name: 'Fer Bisglycinate 18mg',
      description: 'Forme douce de fer pour énergie',
      ingredients: [{ name: 'Fer bisglycinate', amount: '18', unit: 'mg' }],
      dosage: '18mg par jour avec vitamine C',
      evidenceLevel: EvidenceLevel.HIGH,
      benefits: 'Essentiel si carence en fer (fatigue, faiblesse)',
      caution: 'Vérifier taux sanguin avant supplémentation. Constipation possible.',
      targetConditions: ['anemia', 'fatigue', 'low_energy'],
    },
    {
      name: 'Vitamine B12 1000mcg',
      description: 'Vitamine B12 pour végétariens/végans',
      ingredients: [{ name: 'Méthylcobalamine', amount: '1000', unit: 'mcg' }],
      dosage: '1000mcg par jour (sublinguale)',
      evidenceLevel: EvidenceLevel.HIGH,
      benefits: 'Essentiel pour fonction nerveuse et énergie (crucial pour végétariens)',
      caution: 'Indispensable si régime végétalien',
      targetConditions: ['vegan_support', 'energy', 'cognitive_function'],
    },
    {
      name: 'Glycine 3g',
      description: 'Acide aminé pour sommeil réparateur',
      ingredients: [{ name: 'Glycine', amount: '3', unit: 'g' }],
      dosage: '3g avant coucher',
      evidenceLevel: EvidenceLevel.MODERATE,
      benefits: 'Améliore qualité sommeil et récupération',
      caution: 'Généralement très bien toléré',
      targetConditions: ['sleep', 'recovery'],
    },
  ]);

  console.log(`✅ Created ${supplements.length} supplements`);

  // Close connection
  await AppDataSource.destroy();

  console.log('✨ Seed completed successfully!');
  console.log('\n📝 Default credentials:');
  console.log('   Admin: admin@nutrition-humeur.test / Password123!');
  console.log('   User: camille@example.test / Password123!');
}

seed()
  .catch((error) => {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  });
