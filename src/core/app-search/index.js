import commonConst from '../common/utils/commonConst'

let appSearch

if (commonConst.windows()) {
  appSearch = require('./win')
} else if (commonConst.macOS()) {
  appSearch = require('./darwin')
}

export default appSearch.default
