import path from 'path'

export function getDataDir(): string {
  return process.env.JOBTRAIL_DATA_DIR ?? path.join(process.cwd(), 'data')
}
