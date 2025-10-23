import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import WelcomeCard from '../WelcomeCard.vue'

describe('WelcomeCard', () => {
  const defaultProps = {
    title: 'Test Title',
    description: 'Test description',
    technologies: ['Vue', 'TypeScript', 'Tailwind']
  }

  it('renders properly', () => {
    const wrapper = mount(WelcomeCard, {
      props: defaultProps
    })

    expect(wrapper.text()).toContain('Test Title')
    expect(wrapper.text()).toContain('Test description')
    expect(wrapper.text()).toContain('Vue')
    expect(wrapper.text()).toContain('TypeScript')
    expect(wrapper.text()).toContain('Tailwind')
  })

  it('renders custom button text', () => {
    const wrapper = mount(WelcomeCard, {
      props: {
        ...defaultProps,
        buttonText: 'Custom Button'
      }
    })

    expect(wrapper.text()).toContain('Custom Button')
  })

  it('emits click event when button is clicked', async () => {
    const wrapper = mount(WelcomeCard, {
      props: defaultProps
    })

    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toBeTruthy()
  })

  it('disables button when disabled prop is true', () => {
    const wrapper = mount(WelcomeCard, {
      props: {
        ...defaultProps,
        disabled: true
      }
    })

    const button = wrapper.find('button')
    expect(button.attributes('disabled')).toBeDefined()
  })
})