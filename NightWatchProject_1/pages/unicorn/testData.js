const CASH_TYPE = {
  CASH:    'Cash',
  FINANCE: 'Finance'
};
const PROPERTY_TYPE = {
  RESIDENTIAL_FLAT:        'Resendential Flat',
  RESIDENTIAL_PLOT:        'Resendential Plot',
  RESIDENTIAL_HOUSE_VILLA: 'Resendential House/Villa',
  COMMERCIAL_LAND:         'Commercial Land',
  COMMERCIAL_OFFICE_SPACE: 'Commercial Office Space'
};

const TRANSACTION_TYPE = {
  PURCHASE: 'Purchase',
  SALE:     'Sale',
  RENT:     'Rent'
};

const DETAIL_CASH_TYPE = {
  CASH_ONLY:        'Cash Only',
  CASH_AND_FINANCE: 'Cash + Finance'
};
const testData = {
  address:          'Indore',
  dealNumber:       '123456',
  dealType:         TRANSACTION_TYPE.PURCHASE,                  
  cashType:         CASH_TYPE.CASH,                      

  propertyType:     PROPERTY_TYPE.RESIDENTIAL_FLAT,      
  transactionType:  TRANSACTION_TYPE.SALE,               
  detailCashType:   DETAIL_CASH_TYPE.CASH_ONLY,          
  closingDate:      '12-31-2025',                        
  disbursementDate: '12-31-2025',                        
  dealAgentName:    'R J',
  photoFileName:    'sample.png'                         
};

module.exports = { testData,CASH_TYPE,PROPERTY_TYPE, TRANSACTION_TYPE, DETAIL_CASH_TYPE };
