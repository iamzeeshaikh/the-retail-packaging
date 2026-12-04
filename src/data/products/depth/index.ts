import type { ProductFacts } from '../types'
import { depthA } from './batch-a'
import { depthB } from './batch-b'
import { depthC } from './batch-c'
import { depthD } from './batch-d'
import { depthE } from './batch-e'
import { depthG } from './batch-g'
import { depthH } from './batch-h'
import { depthJ } from './batch-j'
import { depthK } from './batch-k'
import { depthZz } from './batch-zz'
import { depthI } from './batch-i'
import { depthF } from './batch-f'

/** Per-product depth content: own questions and buying-guide sections. */
export type DepthMap = Record<string, Pick<ProductFacts, 'asks' | 'guide' | 'skipFaqs'>>

export const DEPTH: DepthMap[] = [depthA, depthB, depthC, depthD, depthE, depthG, depthH, depthJ, depthK, depthZz, depthI, depthF]
