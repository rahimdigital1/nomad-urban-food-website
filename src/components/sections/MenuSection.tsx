'use client'
import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import {
  menuStarters,
  menuMains,
  menuDesserts,
  menuDrinks,
  type MenuItem,
  type DrinkItem,
} from '@/data/menu'

type TabKey = 'starters' | 'mains' | 'desserts' | 'drinks'

function isDrink(item: MenuItem | DrinkItem): item is DrinkItem {
  return 'bottle' in item
}

function MenuRow({ item }: { item: MenuItem | DrinkItem }) {
  if (isDrink(item)) {
    return (
      <div className="flex items-baseline justify-between py-4 border-b border-nomad-gold/10 gap-4">
        <p className="font-body font-medium text-nomad-cream">{item.name}</p>
        <div className="flex gap-4 text-sm text-nomad-mist shrink-0">
          {item.bottle && <span>{item.bottle}</span>}
          {item.glass && <span className="text-nomad-gold/70">{item.glass}</span>}
        </div>
      </div>
    )
  }
  return (
    <div className="flex items-start justify-between py-4 border-b border-nomad-gold/10 gap-6">
      <div className="min-w-0">
        <p className="font-body font-medium text-nomad-cream mb-0.5">{item.name}</p>
        <p className="font-body text-sm text-nomad-mist leading-snug">{item.description}</p>
      </div>
      <span className="text-nomad-gold font-body font-medium shrink-0">{item.price}</span>
    </div>
  )
}

export function MenuSection() {
  const t = useTranslations('menu')
  const tTabs = useTranslations('menu.tabs')
  const [activeTab, setActiveTab] = useState<TabKey>('starters')

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'starters', label: tTabs('starters') },
    { key: 'mains',    label: tTabs('mains')    },
    { key: 'desserts', label: tTabs('desserts') },
    { key: 'drinks',   label: tTabs('drinks')   },
  ]

  const tabItems: Record<TabKey, (MenuItem | DrinkItem)[]> = {
    starters: menuStarters,
    mains:    menuMains,
    desserts: menuDesserts,
    drinks:   menuDrinks,
  }

  return (
    <section id="menu" className="bg-nomad-black py-24 md:py-32 px-6 md:px-10">
      <div className="max-w-3xl mx-auto">
        <p className="text-[11px] tracking-[0.3em] uppercase text-nomad-gold mb-3 font-body">
          {t('number')} · {t('sub')}
        </p>
        <h2
          className="font-display font-bold text-nomad-white leading-tight mb-12"
          style={{ fontSize: 'clamp(34px, 5vw, 60px)' }}
        >
          {t('heading')}
        </h2>

        {/* Tab bar */}
        <div className="flex gap-0 border-b border-nomad-gold/15 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative pb-3 px-4 text-sm tracking-wide font-body whitespace-nowrap transition-colors duration-200 ${
                activeTab === tab.key
                  ? 'text-nomad-gold'
                  : 'text-nomad-mist hover:text-nomad-cream'
              }`}
            >
              {tab.label}
              {activeTab === tab.key && (
                <motion.span
                  layoutId="menu-tab-indicator"
                  className="absolute bottom-0 left-0 right-0 h-px bg-nomad-gold"
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
          >
            {tabItems[activeTab].map((item, i) => (
              <MenuRow key={i} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>

        <p className="mt-8 text-xs text-nomad-mist/60 font-body">{t('note')}</p>
      </div>
    </section>
  )
}
