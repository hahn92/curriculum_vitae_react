import { describe, it, expect, beforeEach } from 'vitest';
import { useCVStore } from './useCVStore';

describe('useCVStore', () => {
  beforeEach(() => {
    // Reset store before each test
    const store = useCVStore.getState();
    store.setPersonalInfo({ name: '', title: '', email: '', phone: '', summary: '' });
    store.experience.forEach((e) => store.removeExperience(e.id));
    store.education.forEach((e) => store.removeEducation(e.id));
    store.setSkills([]);
  });

  it('debería actualizar la información personal', () => {
    const store = useCVStore.getState();
    const newInfo = {
      name: 'Juan Perez',
      title: 'Developer',
      email: 'juan@example.com',
      phone: '123',
      summary: 'Hola',
    };

    store.setPersonalInfo(newInfo);
    expect(useCVStore.getState().personalInfo).toEqual(newInfo);
  });

  it('debería gestionar experiencias laborales', () => {
    const store = useCVStore.getState();
    const exp = {
      position: 'Senior Dev',
      company: 'Google',
      startDate: '2020',
      endDate: '2023',
      description: 'Test',
    };

    store.addExperience(exp);
    const state = useCVStore.getState();
    expect(state.experience).toHaveLength(1);
    expect(state.experience[0]).toMatchObject(exp);
    expect(state.experience[0].id).toBeDefined();

    const updatedExp = { ...state.experience[0], position: 'Lead Dev' };
    store.updateExperience(updatedExp.id, updatedExp);
    expect(useCVStore.getState().experience[0].position).toBe('Lead Dev');

    store.removeExperience(updatedExp.id);
    expect(useCVStore.getState().experience).toHaveLength(0);
  });

  it('debería gestionar la educación', () => {
    const store = useCVStore.getState();
    const edu = { degree: 'Ingeniero', institution: 'MIT', startDate: '2010', endDate: '2015' };

    store.addEducation(edu);
    const state = useCVStore.getState();
    expect(state.education).toHaveLength(1);
    expect(state.education[0]).toMatchObject(edu);

    const updatedEdu = { ...state.education[0], degree: 'Master' };
    store.updateEducation(updatedEdu.id, updatedEdu);
    expect(useCVStore.getState().education[0].degree).toBe('Master');

    store.removeEducation(updatedEdu.id);
    expect(useCVStore.getState().education).toHaveLength(0);
  });

  it('debería gestionar habilidades', () => {
    const store = useCVStore.getState();
    const skills = ['React', 'TypeScript', 'Node.js'];

    store.setSkills(skills);
    expect(useCVStore.getState().skills).toEqual(skills);

    store.addSkill('Docker');
    expect(useCVStore.getState().skills).toContain('Docker');

    store.removeSkill('React');
    expect(useCVStore.getState().skills).not.toContain('React');
  });
});
