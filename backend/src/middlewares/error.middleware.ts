import { Request, Response, NextFunction } from 'express'
import multer from 'multer'
import { t } from '../utils/i18n'
import { MAX_PDF_SIZE_MB } from '../utils/upload'

// Gestionnaire d'erreur global — capte notamment les erreurs multer (fileFilter, taille)
// qui ne passent pas par les try/catch des contrôleurs.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const errorMiddleware = (err: any, req: Request, res: Response, _next: NextFunction): void => {
  console.error(err)

  // Fichier trop volumineux → 413 avec un message traduit (au lieu de "File too large")
  if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
    res.status(413).json({ error: t('pdf.fileTooLarge', req.locale, { max: MAX_PDF_SIZE_MB }) })
    return
  }

  const message = err?.message ? t(err.message, req.locale) : t('common.unexpectedError', req.locale)
  res.status(err.status || 400).json({ error: message })
}